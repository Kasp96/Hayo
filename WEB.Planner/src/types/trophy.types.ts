export interface TrophyPhotos {
  url: string;
  id: string;
}

export interface PhotoSlot {
  url: string | null;
  id: string | null;
}

export interface TrophyItem {
  id: string;
  name?: string;
  title: string;
  description: string;
  achievementDate: string;
  photos: TrophyPhotos[];
  createdAt: string;
  updatedAt: string;
}

export interface Trophy {
  baseTagId: string;
  baseTagName: string;
  trophies: TrophyItem[];
}

export interface PostTrophyRequest {
  title: string;
  description: string;
  baseTagId: string;
  achievementDate: string;
  photos: File[];
}

export interface PostTrophyResponse {
  id: string;
}

export interface PutTrophyRequest {
  trophyId: string;
  title: string;
  description: string;
  achievementDate: string;
  newPhotos: File[];
  photoIdsToRemove: string[];
}
