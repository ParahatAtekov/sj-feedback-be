export interface Feedback {
    id: string;
    satisfaction: string;
    comment: string | null;
    screenshot_url: string | null;
    created_at: string;
}

interface UploadedFile {
    name: string;
    data: Buffer;
    mimetype: string;
}

export interface FeedbackInput {
    satisfaction: string;
    comment?: string;
    screenshot?: UploadedFile;
}