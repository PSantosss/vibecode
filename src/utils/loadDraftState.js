const DRAFT_STORAGE_KEY = "rxflow-draft-v1";

export default function loadDraftState() {
  try {
    const serializedDraft = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!serializedDraft) {
      return null;
    }
    return JSON.parse(serializedDraft);
  } catch (error) {
    console.error("Failed to load saved draft.", error);
    return null;
  }
}
