/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

function CommentsWrapper({ comment }) {
  const [previewImage, setPreviewImage] = useState("");

  const renderComments = (comment) => {
    const { text, link, attachments } = comment;
    const { start, end, url } = link || {};
    if (!text && !link && attachments.length === 0) {
      return null;
    }
    if (text && link) {
      return (
        <span>
          {text.slice(0, start)}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
            onClick={(e) => e.stopPropagation()}
          >
            {text.slice(start, end)}
          </a>
          {text.slice(end)}
        </span>
      );
    }
    if (text && !link) {
      return <span>{text}</span>;
    }
    if (link && !text) {
      return (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
          onClick={(e) => e.stopPropagation()}
        >
          {link}
        </a>
      );
    }
  };

  const renderAttachments = (attachments) => {
    if (attachments.length > 0) {
      return (
        <div>
          {attachments.map((attachment) => {
            const { resourceType, publicId, url, originalName } = attachment;
            switch (resourceType) {
              case "raw":
                return (
                  <a
                    key={publicId}
                    className="text-blue-600 underline"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {originalName}{publicId.substring(publicId.indexOf("."))}
                  </a>
                );
              case "image":
                return (
                  <img
                    key={publicId}
                    src={url}
                    alt={originalName}
                    className="h-80 w-80 cursor-pointer"
                    onClick={() => setPreviewImage(attachment)}
                  />
                );
              default:
                return null;
            }
          })}
        </div>
      );
    }

    return null;
  };

  return (
    <div>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-blue-300 flex items-center justify-center text-xs">
          {comment.author.name.charAt(0).toUpperCase()}
        </div>
        <span className="font-semibold">{comment.author.name}</span>
        <span className="text-sm text-gray-500">
          {new Date(comment.createdAt).toLocaleString()}
        </span>
      </div>
      <div className="mb-2 ml-8 rounded-md p-1 border border-gray-300 w-9/12">
        {renderComments(comment)}
        {renderAttachments(comment.attachments)}
      </div>
      {previewImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center"
          onClick={() => setPreviewImage(null)}
        >
          <img
            src={previewImage.url}
            alt={previewImage.originalName}
            className="max-h-[90vh] max-w-[90vw] rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default CommentsWrapper;
