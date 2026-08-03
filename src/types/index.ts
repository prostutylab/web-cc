export interface Member {
  id: string;
  name: string;
  designation: string | null;
  facebookUrl: string;
  linkedinUrl: string;
  imageUrl: string;
  createdAt: string;
  status: "current" | "alumni";
  panel:
    | "executive"
    | "sub_executive"
    | "executive_member"
    | "general_member"
    | "advisory";
  batch?: number | null;
}

export interface MembersApiResponse {
  members: Member[];
  total: number;
  page: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  availableBatches?: number[];
}
