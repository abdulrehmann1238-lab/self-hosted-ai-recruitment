import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Plus,
  Search,
  Filter,
  FileText,
  Edit2,
  Trash2,
  CheckCircle2,
  Sparkles,
  X,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { KnowledgeDocument } from '../../types';

export const KnowledgeBaseView: React.FC = () => {
  const navigate = useNavigate();
  const {
    knowledgeDocuments,
    addKnowledgeDocument,
    updateKnowledgeDocument,
    deleteKnowledgeDocument,
    toggleKnowledgeDocumentActive
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  // Edit / Add Modal state
  const [editingDoc, setEditingDoc] = useState<KnowledgeDocument | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [titleInput, setTitleInput] = useState('');
  const [categoryInput, setCategoryInput] = useState<KnowledgeDocument['category']>('Company Information');
  const [contentInput, setContentInput] = useState('');
  const [summaryInput, setSummaryInput] = useState('');
  const [visibilityInput, setVisibilityInput] = useState<'Public AI' | 'Internal Only'>('Public AI');

  const categories: KnowledgeDocument['category'][] = [
    'Company Information',
    'Recruitment Policies',
    'Job Descriptions',
    'Application Guidelines',
    'Interview Process',
    'Frequently Asked Questions',
    'Communication Templates'
  ];

  const filteredDocs = knowledgeDocuments.filter(doc => {
    const matchesSearch =
      searchQuery === '' ||
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.summary.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter === 'All' || doc.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const handleOpenAdd = () => {
    setTitleInput('');
    setCategoryInput('Company Information');
    setContentInput('');
    setSummaryInput('');
    setVisibilityInput('Public AI');
    setShowAddModal(true);
  };

  const handleOpenEdit = (doc: KnowledgeDocument) => {
    setEditingDoc(doc);
    setTitleInput(doc.title);
    setCategoryInput(doc.category);
    setContentInput(doc.content);
    setSummaryInput(doc.summary);
    setVisibilityInput(doc.visibility);
  };

  const handleSaveDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim()) return;

    if (editingDoc) {
      updateKnowledgeDocument(editingDoc.id, {
        title: titleInput,
        category: categoryInput,
        content: contentInput,
        summary: summaryInput,
        visibility: visibilityInput
      });
      setEditingDoc(null);
    } else {
      addKnowledgeDocument({
        title: titleInput,
        category: categoryInput,
        content: contentInput,
        summary: summaryInput || contentInput.substring(0, 100),
        active: true,
        visibility: visibilityInput,
        tokenCount: Math.round(contentInput.length / 4)
      });
      setShowAddModal(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
            Company Knowledge Base
          </h1>
          <p className="text-xs sm:text-sm text-[#77817A]">
            Context and policies provided directly to locally hosted Qwen3 8B for accurate candidate communications
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#527563] hover:bg-[#436152] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Knowledge Document</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-[#9BA39D] absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search policies, roles, templates..."
            className="w-full pl-9 pr-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563] w-full sm:w-auto"
        >
          <option value="All">All Categories (7)</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
              doc.active
                ? 'bg-white border-[#E8ECE8] shadow-xs hover:border-[#D0DFE7]'
                : 'bg-[#F7F8F6] border-[#E8ECE8] opacity-60'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#E9F1EB] text-[#527563]">
                  {doc.category}
                </span>

                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${doc.active ? 'bg-[#59846A]' : 'bg-[#9BA39D]'}`} />
                  <span className="text-[10px] text-[#77817A]">{doc.visibility}</span>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#202923] font-heading line-clamp-1">
                  {doc.title}
                </h3>
                <p className="text-xs text-[#77817A] mt-1 line-clamp-3 leading-relaxed">
                  {doc.summary}
                </p>
              </div>

              <div className="text-[10px] text-[#9BA39D] flex items-center justify-between pt-2 border-t border-[#E8ECE8]">
                <span>Updated: {doc.lastUpdated}</span>
                <span>~{doc.tokenCount} tokens</span>
              </div>
            </div>

            <div className="pt-3 mt-3 border-t border-[#E8ECE8] flex items-center justify-between">
              <button
                onClick={() => handleOpenEdit(doc)}
                className="text-xs font-semibold text-[#527563] hover:underline flex items-center gap-1"
              >
                <Edit2 className="w-3 h-3" />
                <span>Edit Document</span>
              </button>

              <button
                onClick={() => deleteKnowledgeDocument(doc.id)}
                className="p-1 text-[#9BA39D] hover:text-[#B85F5B]"
                title="Delete document"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Document Modal */}
      {(showAddModal || editingDoc) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-xl w-full border border-[#E8ECE8] shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8ECE8] pb-3">
              <h3 className="text-base font-bold text-[#202923] font-heading">
                {editingDoc ? 'Edit Knowledge Document' : 'Create Knowledge Document'}
              </h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingDoc(null);
                }}
                className="p-1 rounded text-[#77817A] hover:bg-[#F0F3F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveDoc} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-[#202923] block mb-1">Document Title *</label>
                <input
                  type="text"
                  required
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Category</label>
                  <select
                    value={categoryInput}
                    onChange={(e) => setCategoryInput(e.target.value as KnowledgeDocument['category'])}
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">AI Visibility</label>
                  <select
                    value={visibilityInput}
                    onChange={(e) => setVisibilityInput(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  >
                    <option value="Public AI">Public AI (Available in replies)</option>
                    <option value="Internal Only">Internal Only (Staff context)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-semibold text-[#202923] block mb-1">Summary Description</label>
                <input
                  type="text"
                  value={summaryInput}
                  onChange={(e) => setSummaryInput(e.target.value)}
                  placeholder="One sentence summary for AI indexing..."
                  className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                />
              </div>

              <div>
                <label className="font-semibold text-[#202923] block mb-1">Document Content *</label>
                <textarea
                  rows={6}
                  required
                  value={contentInput}
                  onChange={(e) => setContentInput(e.target.value)}
                  placeholder="Paste policies, requirements, interview rubric, or communication templates..."
                  className="w-full p-3 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                />
              </div>

              <div className="pt-3 border-t border-[#E8ECE8] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingDoc(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-[#77817A] hover:bg-[#F0F3F0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#527563] hover:bg-[#436152] text-white text-xs font-semibold rounded-xl shadow-xs"
                >
                  Save Knowledge Document
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
