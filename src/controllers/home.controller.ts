import { Request, Response} from "express"; // ✅ correcto

export const getHome = async (req: Request, res: Response): Promise<Response> => {
    try {
        const response = {
            status: "OK",
            meta: {
                environment: process.env.NODE_ENV || "development",
                version: "1.0.0",
            }
        };

        return res.status(200).json(response);
    } catch (error: any) {
        return res.status(500).json({ error: error.message });
    }
};