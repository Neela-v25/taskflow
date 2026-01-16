function ColumnSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-3 h-full">
      {Array(3)
        .fill(null)
        .map((_, index) => (
          <div
            key={index}
            className={`bg-white rounded-xl h-3/4 w-3/4 p-3 flex flex-col text-black animate-pulse`}
          >
            {Array(3)
              .fill(null)
              .map((_, index) => (
                <div
                  key={index}
                  className="border border-gray-400 rounded-md mb-1 mt-2 p-2 w-11/12 h-1/6 animate-pulse"
                ></div>
              ))}
          </div>
        ))}
    </div>
  );
}

export default ColumnSkeleton;
