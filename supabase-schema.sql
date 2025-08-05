-- AI Translate CV Database Schema
-- Run this in your Supabase SQL editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types
CREATE TYPE subscription_tier AS ENUM ('free', 'starter', 'pro', 'enterprise');

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    subscription_tier subscription_tier DEFAULT 'free',
    subscription_expires_at TIMESTAMPTZ,
    credits_remaining INTEGER DEFAULT 100,
    daily_usage_count INTEGER DEFAULT 0,
    last_usage_reset TIMESTAMPTZ DEFAULT NOW(),
    creem_subscription_id TEXT,
    creem_customer_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Translations table (serves as translation history)
CREATE TABLE IF NOT EXISTS public.translations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    source_language TEXT NOT NULL,
    target_language TEXT NOT NULL,
    source_text TEXT NOT NULL,
    translated_text TEXT NOT NULL,
    model_used TEXT NOT NULL,
    confidence_score DECIMAL(3,2) DEFAULT 0.0,
    cost_credits INTEGER DEFAULT 0,
    tokens_used INTEGER DEFAULT 0,
    api_cost DECIMAL(10, 6) DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Usage logs table
CREATE TABLE IF NOT EXISTS public.usage_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    model_used TEXT NOT NULL,
    characters_translated INTEGER NOT NULL,
    cost_credits INTEGER NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subscriptions table (for Creem.io integration)
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    creem_subscription_id TEXT UNIQUE,
    creem_customer_id TEXT,
    product_id TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'active',
    current_period_start TIMESTAMPTZ,
    current_period_end TIMESTAMPTZ,
    cancel_at_period_end BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_users_subscription_tier ON public.users(subscription_tier);
CREATE INDEX IF NOT EXISTS idx_translations_user_id ON public.translations(user_id);
CREATE INDEX IF NOT EXISTS idx_translations_created_at ON public.translations(created_at);
CREATE INDEX IF NOT EXISTS idx_usage_logs_user_id ON public.usage_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_usage_logs_created_at ON public.usage_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON public.subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_creem_subscription_id ON public.subscriptions(creem_subscription_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscriptions_updated_at BEFORE UPDATE ON public.subscriptions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_translations_updated_at BEFORE UPDATE ON public.translations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- Users can only see and update their own data
CREATE POLICY "Users can view own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- Users can view their own translations (paid users only for history)
CREATE POLICY "Users can view own translations" ON public.translations
    FOR SELECT USING (
        auth.uid() = user_id AND
        (
            -- Allow viewing for paid users
            (SELECT subscription_tier FROM public.users WHERE id = auth.uid()) IN ('starter', 'pro', 'enterprise')
            OR
            -- Allow viewing recent translations (last 24 hours) for all users
            created_at > NOW() - INTERVAL '24 hours'
        )
    );

CREATE POLICY "Users can insert own translations" ON public.translations
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own translations" ON public.translations
    FOR DELETE USING (
        auth.uid() = user_id AND
        (SELECT subscription_tier FROM public.users WHERE id = auth.uid()) IN ('starter', 'pro', 'enterprise')
    );

-- Users can view their own usage logs
CREATE POLICY "Users can view own usage logs" ON public.usage_logs
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own usage logs" ON public.usage_logs
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Users can view their own subscriptions
CREATE POLICY "Users can view own subscriptions" ON public.subscriptions
    FOR SELECT USING (auth.uid() = user_id);

-- Service role can manage all data (for webhooks and admin operations)
CREATE POLICY "Service role can manage users" ON public.users
    FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');

CREATE POLICY "Service role can manage translations" ON public.translations
    FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');

CREATE POLICY "Service role can manage usage logs" ON public.usage_logs
    FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');

CREATE POLICY "Service role can manage subscriptions" ON public.subscriptions
    FOR ALL USING (auth.jwt() ->> 'role' = 'service_role');

-- Function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, email, subscription_tier, credits_remaining, daily_usage_count, last_usage_reset)
    VALUES (NEW.id, NEW.email, 'free', 100, 0, NOW());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create user profile on signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to reset daily usage count
CREATE OR REPLACE FUNCTION public.reset_daily_usage()
RETURNS void AS $$
BEGIN
    UPDATE public.users 
    SET 
        daily_usage_count = 0,
        last_usage_reset = NOW()
    WHERE 
        last_usage_reset < NOW() - INTERVAL '1 day';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check user limits
CREATE OR REPLACE FUNCTION public.check_user_limits(user_uuid UUID, credits_needed INTEGER)
RETURNS BOOLEAN AS $$
DECLARE
    user_record RECORD;
BEGIN
    SELECT * INTO user_record FROM public.users WHERE id = user_uuid;

    IF NOT FOUND THEN
        RETURN FALSE;
    END IF;

    -- Reset daily usage if needed
    IF user_record.last_usage_reset < NOW() - INTERVAL '1 day' THEN
        UPDATE public.users
        SET
            daily_usage_count = 0,
            last_usage_reset = NOW()
        WHERE id = user_uuid;
        user_record.daily_usage_count := 0;
    END IF;

    -- Check subscription tier limits
    CASE user_record.subscription_tier
        WHEN 'free' THEN
            -- Free tier: check credits
            RETURN user_record.credits_remaining >= credits_needed;
        WHEN 'starter', 'pro', 'enterprise' THEN
            -- Paid tiers: check credits
            RETURN user_record.credits_remaining >= credits_needed;
        ELSE
            RETURN FALSE;
    END CASE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to clean up expired translation history
CREATE OR REPLACE FUNCTION public.cleanup_expired_translations()
RETURNS void AS $$
BEGIN
    -- Delete translations for free users (they shouldn't have history, but clean up just in case)
    DELETE FROM public.translations
    WHERE user_id IN (
        SELECT id FROM public.users WHERE subscription_tier = 'free'
    ) AND created_at < NOW() - INTERVAL '24 hours';

    -- Delete translations older than 30 days for starter users
    DELETE FROM public.translations
    WHERE user_id IN (
        SELECT id FROM public.users WHERE subscription_tier = 'starter'
    ) AND created_at < NOW() - INTERVAL '30 days';

    -- Delete translations older than 90 days for pro users
    DELETE FROM public.translations
    WHERE user_id IN (
        SELECT id FROM public.users WHERE subscription_tier = 'pro'
    ) AND created_at < NOW() - INTERVAL '90 days';

    -- Enterprise users keep unlimited history, so no deletion for them
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- Comments for documentation
COMMENT ON TABLE public.users IS 'User profiles extending Supabase auth.users';
COMMENT ON TABLE public.translations IS 'Translation history and results';
COMMENT ON TABLE public.usage_logs IS 'Usage tracking for billing and analytics';
COMMENT ON TABLE public.subscriptions IS 'Subscription management via Creem.io';

COMMENT ON COLUMN public.users.subscription_tier IS 'User subscription level: free, premium, or pay_per_use';
COMMENT ON COLUMN public.users.credits_remaining IS 'Remaining translation credits (-1 for unlimited)';
COMMENT ON COLUMN public.users.daily_usage_count IS 'Number of translations used today';

COMMENT ON FUNCTION public.check_user_limits IS 'Check if user can perform translation based on their tier and usage';
COMMENT ON FUNCTION public.reset_daily_usage IS 'Reset daily usage counters (run via cron job)';
