const DRAFT_STORAGE_KEY = "rxflow-draft-v1";

export default function saveDraftState(draftState) {
  try {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftState));
    return true;
  } catch (error) {
    console.error("Failed to save draft.", error);
    return false;
  }
}
