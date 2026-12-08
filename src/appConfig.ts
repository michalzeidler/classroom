export const appConfig = {
  title: "Classroom",
  table: "classroom_data",
  repository: "classroom",
  localPort: 5174,
};

export const apps = [
  { title: "Skupiny", repository: "skupiny", localPort: 5173 },
  { title: "Classroom", repository: "classroom", localPort: 5174 },
  { title: "Třídní služby", repository: "sluzby", localPort: 5175 },
];

export function appHref(repository: string, localPort: number): string {
  if (window.location.hostname === "localhost") {
    return `http://localhost:${localPort}/`;
  }
  return `https://michalzeidler.github.io/${repository}/`;
}
