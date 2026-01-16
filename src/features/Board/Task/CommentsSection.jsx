"use client";

import { useRef, useState } from "react";
import { Button, Divider } from "@mui/material";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import InsertLinkIcon from "@mui/icons-material/InsertLink";
import MenuCard from "../../../components/MenuCard";
import { useSession } from "next-auth/react";
import { useCreateCommentMutation } from "../../../store/taskApi";
import { uploadToCloudinary } from "../../../../lib/cloudinary";

function CommentsSection({ boardId, taskId }) {
  const [showButtons, setShowButtons] = useState(false);
  const [isLinkMenuOpen, setIsLinkMenuOpen] = useState(false);

  const commentRef = useRef(null);
  const [comment, setComment] = useState("");
  const [link, setLink] = useState("");
  const [displayText, setDisplayText] = useState("");
  const [startLinkIndex, setStartLinkIndex] = useState(0);
  const [endLinkIndex, setEndLinkIndex] = useState(0);

  const fileRef = useRef(null);
  const [files, setFiles] = useState([]);

  const [createComment, { isLoading }] = useCreateCommentMutation();
  const { data: session } = useSession();

  const onSaveComment = async () => {
    setShowButtons(false);
    const uploadedAttachments = [];
    if(files.length > 0) {
      for (const file of files) {
        try {
          const uploadedFile = await uploadToCloudinary(file);  
          uploadedAttachments.push(uploadedFile);
        } catch (error) {
          console.error("Error uploading file:", error);
        }
      }
    }

    const newComment = {
      taskId,
      author: session?.user?.id,
      text: comment,
      link: link && {
        start: startLinkIndex,
        end: endLinkIndex,
        url: link,
      },
      attachments: uploadedAttachments || [],
    };

    await createComment({
      boardId,
      taskId,
      comment: newComment,
    });

    setComment("");
    setLink("");
    setDisplayText("");
    setStartLinkIndex(0);
    setEndLinkIndex(0);
    setFiles([]);
  };
  const onInsertLink = () => {
    const input = commentRef.current;
    if (!input) return;

    const start = input.selectionStart;
    const end = input.selectionEnd;

    const textToInsert = displayText || link;

    const updatedComment =
      comment.slice(0, start) + textToInsert + comment.slice(end);

    const index = updatedComment.indexOf(textToInsert);

    setStartLinkIndex(index);
    setEndLinkIndex(index + textToInsert.length);

    setComment(updatedComment);

    // move cursor after inserted text
    requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(
        start + textToInsert.length,
        start + textToInsert.length
      );
    });

    setIsLinkMenuOpen(false);
    setDisplayText("");
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prevFiles) => [...prevFiles, ...selectedFiles]);
  };

  return (
    <>
      <div
        id="comment_area"
        className={`border border-gray-400 rounded-md ${
          showButtons ? "h-40" : "h-10 p-2"
        } w-11/12 flex flex-col mb-3`}
      >
        {!showButtons ? (
          <p
            className={`${
              !comment && "font-light text-gray-400 select-none"
            }  cursor-pointer`}
            onClick={() => setShowButtons(true)}
          >
            {comment ? (
              <>
                {comment.slice(0, startLinkIndex)}
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  {comment.slice(startLinkIndex, endLinkIndex)}
                </a>
                {comment.slice(endLinkIndex)}
              </>
            ) : (
              <em>Add a comment</em>
            )}
          </p>
        ) : (
          <>
            <div
              id="header"
              className="flex gap-2 p-2 *:cursor-pointer items-center relative"
            >
              <AttachFileIcon
                fontSize="small"
                onClick={() => {
                  fileRef.current.click();
                }}
              />
              <input
                type="file"
                multiple
                className="hidden"
                ref={fileRef}
                onChange={handleFileChange}
              />
              <InsertLinkIcon
                fontSize="small"
                onClick={() => setIsLinkMenuOpen(true)}
              />
              {isLinkMenuOpen && (
                <MenuCard
                  position={"top-10"}
                  height="h-65"
                  cardTitle={"Add link"}
                  onClose={() => setIsLinkMenuOpen(false)}
                >
                  <div className="flex flex-col gap-2">
                    <span className="font-medium">Link*</span>
                    <input
                      className="border border-gray-300 outline-blue-300 p-2 rounded"
                      placeholder="Paste a link"
                      value={link}
                      onChange={(e) => setLink(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="font-medium">
                      {"Display Text(optional)"}
                    </span>
                    <input
                      className="border border-gray-300 outline-blue-300 p-2 rounded"
                      placeholder="Text to display"
                      value={displayText}
                      onChange={(e) => setDisplayText(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-3 mt-3">
                    <Button variant="contained" onClick={onInsertLink}>
                      Insert
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={() => setIsLinkMenuOpen(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </MenuCard>
              )}
            </div>
            <Divider flexItem={true} />
            <input
              type="text"
              className="py-1 px-3 mt-2 outline-none"
              placeholder="Write a comment"
              ref={commentRef}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            {files.length > 0 && (
              <div className="flex flex-col ml-3">
                {files.map((file, index) => (
                  <span key={index} className="text-sm">
                    {file.name}
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      {showButtons && (
        <div className="flex gap-3 mb-3">
          <Button
            variant="contained"
            onClick={onSaveComment}
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Save"}
          </Button>
          <Button variant="outlined" onClick={() => setShowButtons(false)}>
            Cancel
          </Button>
        </div>
      )}
    </>
  );
}

export default CommentsSection;
