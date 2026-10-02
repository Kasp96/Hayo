export interface Tags {
  baseTagId: string;
  name: string;
  level: number;
  isActive: boolean;
}

export interface ProfileItem {
  id: string;
  firstName: string;
  age: number;
  gender: number;
  distanceInKilometers: number;
  tags: Tags[];
  bio: string;
  avatarUrl: string;
}

export interface AllProfiles {
  items: ProfileItem[];
  nextCursor: string;
}

export interface Location {
  latitude: number;
  longitude: number;
}

export interface Photos {
  id: string;
  presignedUrl: string;
  isMain: boolean;
  order: number;
}

export interface ProfilePhotoSlot {
  id: string | null;
  url: string | null;
  isMain?: boolean;
  order?: number;
}

export interface EditProfileState {
  bio: string;
  birthDate: string;
  gender: number | null;
  trainingFrequency: number | null;
  handedness: number | null;
  height: number | string | null;
  phoneNumber: string | null;
  latitude: number | null;
  photoIdsToDelete: string[];
  languageCodes: string[];
  longitude: number | null;
  mainPhotoId: string;
  photos: ProfilePhotoSlot[];
  newPhotos: (File | null)[];
  cityName?: string;
  city?: string;
  cityId?: string | null;
  picturePresignedUrl?: string;
  firstName?: string;
  hideProfile: boolean;
  maxDistance: number;
}

export interface UserProfile {
  birthDate: string;
  firstName: string;
  picturePresignedUrl: string;
  gender: number;
  city: string;
  bio: string;
  phoneNumber: string;
  height: number;
  handedness: number;
  trainingFrequency: number;
  location: Location;
  languageCodes: string[];
  photos: Photos[];
  hideProfile: boolean;
  maxDistance: number;
}
export interface GetUserProfileResponse {
  status: number;
  data: UserProfile;
}

export interface SendUserProfileRequest {
  birthDate: string;
  firstName: string;
  file: File[];
  gender: number;
  cityId: string;
  latitude: number;
  longitude: number;
}

export interface PatchUserEditProfileRequest {
  newPhotos?: File[];
  gender?: number;
  trainingFrequency?: number;
  handedness?: number;
  height?: number | string | null;
  phoneNumber?: string;
  bio?: string;
  latitude?: number;
  photoIdsToDelete?: string[];
  languageCodes?: string[];
  longitude?: number;
  mainPhotoId?: string;
  hideProfile: boolean;
  maxDistance: number;
}

export interface TagsOverview {
  name: string;
  level: number;
}

export interface TrophiesOverview {
  date: string;
  description: string;
  emoji: string;
  id: string;
  photoUrl: string;
  sport: string;
  title: string;
}

export interface ProfileOverview {
  name: string;
  age: number;
  city: string;
  bio: string;
  avatarUrl: string;
  height: number;
  gender: string;
  handedness: string;
  trainingFrequency: string;
  languages: string[];
  tags: TagsOverview[];
  trophies: TrophiesOverview[];
}
