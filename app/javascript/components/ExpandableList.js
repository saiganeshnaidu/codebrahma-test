// import React, { useState } from "react";

// export default function ExpandableList({ title, items, idKey, labelFn }) {
//   const [expanded, setExpanded] = useState({});

//   const toggleExpand = (id) => {
//     setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
//   };

//   return (
//     <div className="mb-8">
//       <h2 className="text-xl font-bold mb-3">{title}</h2>
//       <ul className="space-y-2">
//         {items.map((item) => (
//           <li
//             key={item[idKey]}
//             className="border rounded-md p-3 hover:bg-gray-50 cursor-pointer"
//           >
//             <div
//               className="flex justify-between items-center"
//               onClick={() => toggleExpand(item[idKey])}
//             >
//               <span>{labelFn(item)}</span>
//               <span className="text-gray-500">
//                 {expanded[item[idKey]] ? "▲" : "▼"}
//               </span>
//             </div>

//             {expanded[item[idKey]] && (
//               <div className="mt-2 pl-4 border-l">
//                 <h4 className="font-medium mb-1">Comments:</h4>
//                 {item.comments.length > 0 ? (
//                   <ul className="space-y-1">
//                     {item.comments.map((c) => (
//                       <li
//                         key={c.id}
//                         className="text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded"
//                       >
//                         {c.body_string}
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p className="text-sm text-gray-500">No comments yet.</p>
//                 )}
//               </div>
//             )}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";

export default function ExpandableList({ title, items, idKey, labelFn, type }) {
  const [expanded, setExpanded] = useState({});
  const [newComments, setNewComments] = useState({});
  const [localItems, setLocalItems] = useState(items);

  // 👇 sync localItems whenever items prop changes (e.g. after fetch)
  useEffect(() => {
    setLocalItems(items);
  }, [items]);

  const toggleExpand = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleChange = (id, value) => {
    setNewComments((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (id) => {
    const body_string = newComments[id];
    if (!body_string?.trim()) return;

    const res = await fetch("/dashboard/create_comment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
          commentable_id: id,
          commentable_type: type,
          body_string,
      }),
    });

    if (res.ok) {
      const newComment = await res.json();
      setLocalItems((prev) =>
        prev.map((item) =>
          item[idKey] === id
            ? { ...item, comments: [...item.comments, newComment] }
            : item
        )
      );
      setNewComments((prev) => ({ ...prev, [id]: "" }));
    } else {
      alert("Failed to add comment");
    }
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold mb-3">{title}</h2>
      <ul className="space-y-2">
        {localItems.map((item) => (
          <li
            key={item[idKey]}
            className="border rounded-md p-3 hover:bg-gray-50"
          >
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleExpand(item[idKey])}
            >
              <span>{labelFn(item)}</span>
              <span className="text-gray-500">
                {expanded[item[idKey]] ? "▲" : "▼"}
              </span>
            </div>

            {expanded[item[idKey]] && (
              <div className="mt-2 pl-4 border-l">
                <h4 className="font-medium mb-1">Comments:</h4>
                {item.comments.length > 0 ? (
                  <ul className="space-y-1 mb-2">
                    {item.comments.map((c) => (
                      <li
                        key={c.id}
                        className="text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded"
                      >
                        {c.body_string}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500 mb-2">No comments yet.</p>
                )}

                {/* Add Comment Form */}
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newComments[item[idKey]] || ""}
                    onChange={(e) => handleChange(item[idKey], e.target.value)}
                    placeholder="Write a comment..."
                    className="flex-grow border rounded px-2 py-1 text-sm"
                  />
                  <button
                    onClick={() => handleSubmit(item[idKey])}
                    className="bg-blue-500 text-white text-sm px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Add
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
