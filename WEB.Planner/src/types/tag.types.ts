export interface BaseTag {
  id: string;
  name: string;
  isLevelRequired: boolean;
}

export interface UserTag {
  id: string;
  baseTagId: string;
  level: number;
}

export interface UserTagDetailed {
  id: string;
  level: number;
  name: string;
  isActive: boolean;
}

export interface GetBaseTagsResponse {
  items: BaseTag[];
  total: number;
}
