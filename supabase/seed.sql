-- ==============================================================================
-- Travetic Seed Data: Himachal Pradesh Regional Knowledge & Default Tiers
-- ==============================================================================

-- 1. Subscription Plans
INSERT INTO public.subscription_plans (id, name, code, monthly_price, ai_credits_per_month, max_users, max_active_leads, features)
VALUES 
  ('11111111-1111-1111-1111-111111111101', 'Starter', 'starter', 999.00, 100, 2, 50, '{"ai_planner": true, "pdf_quotations": true, "sms_reminders": false, "custom_branding": false}'::jsonb),
  ('11111111-1111-1111-1111-111111111102', 'Growth', 'growth', 2499.00, 300, 5, 200, '{"ai_planner": true, "pdf_quotations": true, "sms_reminders": true, "custom_branding": true}'::jsonb),
  ('11111111-1111-1111-1111-111111111103', 'Professional', 'professional', 4999.00, 1000, 15, 1000, '{"ai_planner": true, "pdf_quotations": true, "sms_reminders": true, "custom_branding": true, "advanced_analytics": true}'::jsonb)
ON CONFLICT (code) DO NOTHING;

-- 2. Curated Himachal Pradesh Destinations & Circuits
INSERT INTO public.destinations (id, name, state, region, description, ideal_days, best_season, altitude_meters, popular_attractions)
VALUES
  (
    '22222222-2222-2222-2222-222222222201',
    'Manali & Solang Valley',
    'Himachal Pradesh',
    'Kullu District',
    'The adventure and leisure capital of Himachal, surrounded by cedar forests and Pir Panjal peaks. Gateway to Atal Tunnel and Lahaul.',
    4,
    'October to June (Snow in Dec-Feb)',
    2050,
    '["Hadimba Temple", "Solang Valley Snow Point", "Atal Tunnel & Sissu", "Jogini Waterfalls", "Old Manali Cafes", "Vashisht Hot Springs"]'::jsonb
  ),
  (
    '22222222-2222-2222-2222-222222222202',
    'Shimla & Kufri',
    'Himachal Pradesh',
    'Shimla District',
    'The historic summer capital of British India with colonial architecture, scenic walking ridges, toy train heritage, and dense pine hills.',
    3,
    'Year-round (Snow in Dec-Jan)',
    2276,
    '["The Ridge & Mall Road", "Jakhoo Temple (Hanuman Statue)", "Kufri Adventure Park", "Christ Church", "Viceregal Lodge", "Mashobra"]'::jsonb
  ),
  (
    '22222222-2222-2222-2222-222222222203',
    'Dharamshala & McLeod Ganj',
    'Himachal Pradesh',
    'Kangra District',
    'Nestled in the shadow of the mighty Dhauladhar range, home to His Holiness the Dalai Lama, Tibetan culture, tea gardens, and scenic treks.',
    3,
    'March to June, September to December',
    1457,
    '["Tsuglagkhang Complex (Dalai Lama Temple)", "Bhagsunath Temple & Waterfall", "Triund Trek Base", "St. John in the Wilderness", "Kangra Tea Gardens", "Norbulingka Institute"]'::jsonb
  ),
  (
    '22222222-2222-2222-2222-222222222204',
    'Karsog Valley',
    'Himachal Pradesh',
    'Mandi District',
    'An untouched green cradle known for ancient wooden pagodas, apple orchards, terraced fields, and peaceful authentic village hospitality.',
    3,
    'March to November (Apple harvest in July-Aug)',
    1404,
    '["Mamleshwar Mahadev (Ancient Akhand Dhuni)", "Kamaksha Temple (Kao)", "Mahunag Temple", "Pangna Fort", "Shikari Devi Sanctuary (High Peak)"]'::jsonb
  ),
  (
    '22222222-2222-2222-2222-222222222205',
    'Spiti Valley',
    'Himachal Pradesh',
    'Lahaul & Spiti District',
    'A high-altitude cold desert with ancient cliffside monasteries, lunar landscapes, star-studded night skies, and highest motorable villages.',
    7,
    'May to October (Roads accessible)',
    3800,
    '["Key Monastery", "Kibber Wildlife Sanctuary", "Hikkim (Highest Post Office)", "Langza (Fossil Village)", "Kaza Market", "Chandratal Lake (Moon Lake)"]'::jsonb
  ),
  (
    '22222222-2222-2222-2222-222222222206',
    'Jibhi & Tirthan Valley',
    'Himachal Pradesh',
    'Kullu District',
    'Riverside hamlet bordering the Great Himalayan National Park (UNESCO). Renowned for brown trout fishing, pine trails, and stone-and-wood cottages.',
    3,
    'March to June, October to December',
    1600,
    '["Jibhi Waterfall", "Jalori Pass (10,800 ft)", "Serolsar Lake Trek", "Chehni Kothi 1500-yr tower", "Tirthan River Angling"]'::jsonb
  )
ON CONFLICT (name) DO NOTHING;

-- 3. Initial Sample Agency Profile & Team (For local dev and testing)
INSERT INTO public.organizations (id, name, slug, email, phone, city, state, currency, status)
VALUES (
  'a0000000-0000-0000-0000-000000000001',
  'Himalayan Crest Adventures',
  'himalayan-crest',
  'info@himalayancrest.com',
  '+91 98160 88990',
  'Manali',
  'Himachal Pradesh',
  'INR',
  'active'
) ON CONFLICT (slug) DO NOTHING;
