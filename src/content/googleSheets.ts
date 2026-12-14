import { google } from "googleapis";

const auth = new google.auth.GoogleAuth({
	keyFilename: "data-fetcher-key.json", scopes: [
     'https://www.googleapis.com/auth/drive',
     'https://www.googleapis.com/auth/drive.file',
     'https://www.googleapis.com/auth/drive.readonly',
     'https://www.googleapis.com/auth/spreadsheets',
     'https://www.googleapis.com/auth/spreadsheets.readonly',
   ] })

google.options({ auth })
const authClient = await auth.getClient();
const projectId = await auth.getProjectId();

const sheets = google.sheets({version: "v4", auth})

function padArray<T>(arr: Array<T>, len: number, fill: T) {
	  return arr.concat(Array(len).fill(fill)).slice(0,len);
}

export async function loadSheet(id: string, range: string) {
	// return (await sheets.spreadsheets.values.get({ spreadsheetId: id, range, valueRenderOption: 'FORMATTED_VALUE' })).data.values;
	return []
}
