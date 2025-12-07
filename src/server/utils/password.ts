export function validatePasswordComplexity(pw: string): boolean {
if (!pw || pw.length < 8) return false;
const hasLetter = /[A-Za-z]/.test(pw);
const hasNumber = /[0-9]/.test(pw);
const hasSymbol = /[^A-Za-z0-9]/.test(pw);
return hasLetter && hasNumber && hasSymbol;
}