import React from 'react';
import { InfoboxProps } from '../types';
import { getWikimediaUrl } from '../services/gemini';

const WikiInfobox: React.FC<InfoboxProps> = ({ data, title, imageFilename }) => {
  const imageUrl = imageFilename ? getWikimediaUrl(imageFilename) : null;
  
  // Find specific fields for the header to style differently if needed, 
  // but standard Wiki is just key-value rows.
  
  return (
    <div className="bg-[#f8f9fa] border border-[#a2a9b1] p-1 text-[88%] leading-[1.5em] w-full md:w-[300px] float-right ml-4 mb-4 shadow-sm">
      <div className="bg-[#b0c4de] text-center font-bold p-2 text-[125%] leading-tight rounded-t-sm">
        {title}
      </div>
      
      {imageUrl && (
        <div className="p-2 flex justify-center bg-white border-b border-[#a2a9b1] mb-1">
            <img 
              src={imageUrl} 
              alt={title} 
              className="max-w-full h-auto object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/200/300"; // Fallback
              }}
            />
        </div>
      )}

      <table className="w-full border-collapse">
        <tbody>
          {data.map((item, index) => (
            <tr key={index} className={index % 2 === 0 ? "" : "bg-[#f8f9fa]"}>
              <th className="text-left align-top pr-2 py-1 font-bold w-[40%] text-[#202122]">
                {item.label}
              </th>
              <td className="align-top py-1 text-[#202122]">
                {/* Render line breaks if value has multiple lines */}
                {item.value.split('\n').map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="bg-[#e1e8f2] text-center text-xs py-1 mt-2 border-t border-[#a2a9b1]">
        <span className="text-[#0645ad] cursor-pointer hover:underline">Edit source</span>
      </div>
    </div>
  );
};

export default WikiInfobox;