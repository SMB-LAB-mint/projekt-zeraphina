import anyAscii from "any-ascii";

export function commonNameToID(name: string): string {
	return anyAscii(name).toLowerCase().trim().replaceAll(" ", "-").replaceAll("\n", "-");
}
