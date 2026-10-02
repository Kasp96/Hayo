import { TagsSubtitle } from '@/components/tagsPicker/components/TagsSubtitle';
import styles from './MainEditTags.module.css'
import { TagsPicker } from "@/components/tagsPicker/TagsPicker";

export const MainEditTags = () => {
  return (
    <div className={styles.section}>
      <TagsPicker>
        <TagsSubtitle/>
      </TagsPicker>
    </div>
  );
};
