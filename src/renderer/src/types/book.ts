export type BookStatus = "UNREAD" | "READ" | "BAD";

export type BookRating = boolean | null;

export interface BookData {
    key: string;
    title: string;
    author_name: string;
    cover_edition: string;
    status: BookStatus;
    favorite: boolean;
    rated: BookRating;
    review: string;
}