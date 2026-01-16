/* eslint-disable @next/next/no-img-element */
import AttachmentIcon from "@mui/icons-material/Attachment";
import { formatLogTime } from "../../../utils/timeUtil";

function AttachmentsSection({ attachments }) {
  console.log(attachments);
  return (
    <div className="w-full">
      <span className="flex items-center gap-1 mt-4">
        <AttachmentIcon />
        Attachments
      </span>
      <div className="flex flex-col w-full">
        {attachments?.map((attachment) => {
          const { originalName, publicId, url, createdAt, resourceType } =
            attachment;
          return (
            <li
              key={publicId}
              className="flex gap-3 items-center p-2 ml-6 mt-1.5 w-full"
            >
              {resourceType !== "raw" ? (
                <img src={url} alt={originalName} className="h-10 w-10" />
              ) : (
                <div className="h-10 w-10 border border-gray-400 text-xs p-1 flex items-center bg-gray-300">
                  {publicId.substring(publicId.indexOf(".") + 1).toUpperCase()}
                </div>
              )}
              <div className="flex flex-col w-full">
                <span>
                  {originalName}
                  {resourceType === "raw" &&
                    publicId.substring(publicId.indexOf("."))}
                </span>
                <em className="text-sm">Added on {formatLogTime(createdAt)}</em>
              </div>
            </li>
          );
        })}
      </div>
    </div>
  );
}

export default AttachmentsSection;
