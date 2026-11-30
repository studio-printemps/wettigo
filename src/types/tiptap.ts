/** Nœud d'un document JSON Tiptap/ProseMirror stocké par eastmain. */
export type TiptapNode = {
  type: string;
  attrs?: Record<string, unknown>;
  content?: TiptapNode[];
  marks?: { type: string; attrs?: Record<string, unknown> }[];
  text?: string;
};

/** Document JSON Tiptap tel que persisté par eastmain (pages, formulaires, courriels). */
export type TiptapDocument = {
  type: 'doc';
  content?: TiptapNode[];
};
