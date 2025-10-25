import express, { Request, Response } from "express";
// Import UploadedFile type along with the default export
import fileUpload, { UploadedFile } from "express-fileupload";
import { createFeedback, getFeedback } from "../services/supabase";
import { FeedbackInput } from "../types/feedback";

const router = express.Router();

router.post('/', fileUpload(), async (req: Request, res: Response) => {
    try {
        const { satisfaction, comment } = req.body;
        // This variable is of type: UploadedFile | UploadedFile[] | undefined
        const screenshot = req.files?.screenshot;

        if (!['very disappointed', 'somewhat disappointed', 'not disappointed'].includes(satisfaction)) {
            return res.status(400).json({ error: 'Invalid satisfaction value' });
        }

        // --- START: Fix for TSError ---
        
        // 1. Declare a variable to hold the final screenshot data
        let screenshotData: FeedbackInput['screenshot'] = undefined;

        // 2. Check if a screenshot actually exists
        if (screenshot) {
            // 3. Handle both single file and array cases
            //    Explicitly tell TypeScript we will get a single UploadedFile
            const file: UploadedFile = Array.isArray(screenshot)
                ? screenshot[0]   // If it's an array, take the first file
                : screenshot;     // Otherwise, use the single file

            // 4. Build the screenshot object using the 'file' variable
            screenshotData = {
                name: file.name,
                data: file.data,
                mimetype: file.mimetype
            };
        }
        // --- END: Fix for TSError ---

        const input: FeedbackInput = {
            satisfaction,
            comment,
            // 5. Assign the processed screenshot data (which is either the object or undefined)
            screenshot: screenshotData
        };
        
        const feedback = await createFeedback(input);
        res.status(201).json(feedback);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/', async (req: Request, res: Response) => {
    try {
        const feedback = await getFeedback();
        res.status(200).json(feedback);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
});

export default router;