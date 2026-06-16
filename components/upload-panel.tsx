'use client';

import { useEffect, useState } from 'react';

type DocumentItem = {
  id: string;
  name: string;
  size: number;
  uploadedAt: string;
};

export default function UploadPanel() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string>('');
  const [documents, setDocuments] = useState<DocumentItem[]>([]);

  useEffect(() => {
    fetchDocuments();
  }, []);

  async function fetchDocuments() {
    const response = await fetch('/api/upload');

    if (response.ok) {
      const data = await response.json();
      setDocuments(data.documents || []);
      return;
    }

    setDocuments([]);
  }

  async function handleUpload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      setStatus('Please choose a document to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json();
      setStatus(data?.error ?? 'Upload failed.');
      return;
    }

    setFile(null);
    setStatus('Document uploaded successfully!');
    fetchDocuments();
  }

  return (
    <section className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-100">Upload study materials</h2>
          <p className="mt-2 text-slate-400">Upload PDFs or notes to start asking questions and generating summaries.</p>
        </div>
        <form onSubmit={handleUpload} className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <label className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-700/90 bg-slate-950 px-4 py-3 text-slate-300 transition hover:border-cyan-400 sm:w-auto">
            <span>{file ? file.name : 'Choose a document'}</span>
            <input
              type="file"
              accept=".pdf,.txt,.doc,.docx"
              className="hidden"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
          </label>
          <button
            type="submit"
            className="rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Upload
          </button>
        </form>
        {status ? <p className="text-sm text-cyan-200">{status}</p> : null}
        <div className="rounded-3xl border border-slate-800/80 bg-slate-950/70 p-4">
          <h3 className="text-lg font-semibold text-slate-100">Uploaded documents</h3>
          {documents.length === 0 ? (
            <p className="mt-3 text-slate-400">No documents uploaded yet.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {documents.map((doc) => (
                <li key={doc.id} className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-100">{doc.name}</p>
                      <p className="text-sm text-slate-400">Uploaded {new Date(doc.uploadedAt).toLocaleString()}</p>
                    </div>
                    <span className="rounded-full bg-slate-800/90 px-3 py-1 text-xs text-slate-300">
                      {(doc.size / 1024).toFixed(1)} KB
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
