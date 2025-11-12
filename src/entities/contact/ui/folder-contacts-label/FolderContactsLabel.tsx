import { Badge } from "antd";
import { SFolderListLabel, SLetter } from "./folderContactsLabel.styles.ts";
import type { FC } from "react";
import type { IFolderContactsLabel } from "../../model/folderContactsLabel.types.ts";

export const FolderListLabel: FC<IFolderContactsLabel> = ({
  letter,
  peopleCount,
}) => {
  return (
    <SFolderListLabel>
      <SLetter>{letter}</SLetter>
      <Badge overflowCount={999} showZero count={peopleCount} />
    </SFolderListLabel>
  );
};
