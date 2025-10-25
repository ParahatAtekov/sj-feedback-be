import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { Feedback, FeedbackInput } from "../types/feedback";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing SUPABASE_URL or SUPABASE_ANON_KEY in environment variables');
  }

const supabase = createClient(supabaseUrl, supabaseKey);

export async function createFeedback(input: FeedbackInput): Promise<Feedback> {
    let screenshot_url: string | null = null;

    if (input.screenshot) {
        const fileName = `${Date.now()}-${input.screenshot.name}`;
        const { data, error } = await supabase.storage
            .from("screenshots")
            .upload(fileName, input.screenshot.data, {
                contentType: input.screenshot.mimetype,
            });

            if (error) throw new Error(`Storage error ${error.message}`);
            screenshot_url = supabase.storage.from('screenshots').getPublicUrl(fileName).data.publicUrl;

    }

    const { data, error } = await supabase
        .from('feedback')
        .insert([{ 
            satisfaction: input.satisfaction,
            comment: input.comment || null, 
            screenshot_url }]).select().single();

    if (error) throw new Error(`Database error: ${error.message}`);
    return data as Feedback;
}

export async function getFeedback(): Promise<Feedback[]> {
    const { data, error } = await supabase.from('feedback').select('*');
    if (error) throw new Error(`Database error: ${error.message}`);
    return data as Feedback[];
}