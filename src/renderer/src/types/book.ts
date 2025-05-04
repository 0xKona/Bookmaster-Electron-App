export type BookStatus = "UNREAD" | "READ" | "BAD";
export const bookStatusTypes: BookStatus[] = ["UNREAD", "READ", "BAD"]

export type BookRating = 0 | 1 | 2 | 3 | 4 | 5 | null;

export interface BookData {
    key: string | undefined;
    title: string;
    author_name: string;
    cover_edition: string;
    status: BookStatus;
    favorite: boolean;
    rated: BookRating;
    review: string;
    custom?: boolean;
}