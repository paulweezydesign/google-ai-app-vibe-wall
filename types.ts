
export const aspectRatios = ["9:16", "16:9", "1:1", "4:3", "3:4"] as const;
export type AspectRatio = typeof aspectRatios[number];

export interface GeneratedImage {
    id: string;
    url: string;
}
