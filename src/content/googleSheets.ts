import { google } from "googleapis";
const apiKey = import.meta.env.GOOGLE_API_KEY

const sheets = google.sheets({
	version: "v4",
	auth: apiKey
})


export async function loadSheet(id: string) {
	return (await sheets.spreadsheets.get({spreadsheetId: id})).data
}
