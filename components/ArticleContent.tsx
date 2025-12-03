import React from 'react';
import { WikiProfileData } from '../types';
import WikiInfobox from './WikiInfobox';

interface ArticleContentProps {
  data: WikiProfileData;
}

const ArticleContent: React.FC<ArticleContentProps> = ({ data }) => {
  return (
    <div className="bg-white p-6 md:p-10 shadow-sm border border-[#a7d7f9] min-h-screen">
      <h1 className="font-serif-wiki text-[2.2rem] border-b border-[#a2a9b1] mb-4 pb-1 font-normal text-[#000]">
        {data.title}
      </h1>
      
      {/* SiteSub */}
      <div className="text-[0.85em] text-[#54595d] -mt-2 mb-4">From Wikipedia, the free encyclopedia</div>

      <div className="relative clearfix text-[#202122] text-[16px] leading-[1.6]">
        {/* Infobox floats right inside this container */}
        <WikiInfobox 
          data={data.infobox} 
          title={data.title} 
          imageFilename={data.imageFilename} 
        />
        
        {/* Biography Text */}
        {data.biography.split('\n\n').map((paragraph, idx) => (
          <p key={idx} className="mb-4">
            {paragraph}
          </p>
        ))}

        {/* Mock Sections to make it look real */}
        <div className="mt-8">
          <h2 className="font-serif-wiki text-[1.5em] border-b border-[#a2a9b1] mb-3 pb-1 mt-6">
            <span className="font-bold">See also</span>
          </h2>
          <ul className="list-disc pl-5 text-[#0645ad]">
            <li><span className="hover:underline cursor-pointer">Hacker groups</span></li>
            <li><span className="hover:underline cursor-pointer">Information security</span></li>
          </ul>

          <h2 className="font-serif-wiki text-[1.5em] border-b border-[#a2a9b1] mb-3 pb-1 mt-6">
            <span className="font-bold">References</span>
          </h2>
          <div className="text-sm text-gray-600">
             1. ^ References are listed in this section.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleContent;