import { TagsPicker } from "@/components/tagsPicker/TagsPicker";
import { TagsHeader } from "./components/TagsHeader";
import { TagsSubtitle } from "@/components/tagsPicker/components/TagsSubtitle";

export const TagsStep = () => {
  return (
    <>
      <TagsPicker>
        <TagsHeader>
          <TagsSubtitle/>
        </TagsHeader>
      </TagsPicker>
    </>
  );
};
