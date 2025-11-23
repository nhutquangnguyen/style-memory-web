-- Enable Row Level Security on services table (if not already enabled)
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Option 1: Allow public read access to services table
CREATE POLICY "Enable read access for all users on services" ON services
    FOR SELECT USING (true);

-- Option 2: Allow only authenticated users to read services
-- CREATE POLICY "Enable read access for authenticated users on services" ON services
--     FOR SELECT USING (auth.role() = 'authenticated');

-- Option 3: Allow users to read services only for their own stores
-- CREATE POLICY "Enable read access for services in user stores" ON services
--     FOR SELECT USING (
--         EXISTS (
--             SELECT 1 FROM stores
--             WHERE stores.id = services.store_id
--             AND stores.user_id = auth.uid()
--         )
--     );

-- Check current policies on services table
SELECT * FROM pg_policies WHERE tablename = 'services';