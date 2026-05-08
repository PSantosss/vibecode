export default function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const fileReader = new FileReader();
    fileReader.onload = (event) => resolve(String(event.target?.result || ""));
    fileReader.onerror = () => reject(new Error("Unable to read file."));
    fileReader.readAsText(file);
  });
}
