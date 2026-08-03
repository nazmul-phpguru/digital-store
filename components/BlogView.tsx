'use client';

import React from 'react';
import { BookOpen, Calendar, Clock, User, ArrowRight, Sparkles } from 'lucide-react';
import { SAMPLE_BLOG_POSTS } from '../lib/sample-data';

export const BlogView: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-10 text-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center space-y-3">
          <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Engineering Blog
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900">
            Technical SEO, PHP Performance & E-Commerce Security
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm max-w-xl mx-auto">
            In-depth architectural guides, benchmark benchmarks, and core web vitals optimization techniques.
          </p>
        </div>

        <div className="space-y-6">
          {SAMPLE_BLOG_POSTS.map((post) => (
            <article key={post.id} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="bg-slate-100 font-bold text-slate-700 px-2.5 py-1 rounded-md">{post.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
              </div>

              <h2 className="text-xl font-bold text-slate-900">{post.title}</h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{post.excerpt}</p>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-500">By {post.author}</span>
                <button 
                  onClick={() => alert(`Full article reader opened for "${post.title}"`)}
                  className="text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
