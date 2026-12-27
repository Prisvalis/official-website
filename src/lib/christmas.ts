/**
 * 聖誕裝飾開關。
 *
 * 全站只認 christmasEnabled()。季節結束後把 christmasOn 改成 false，
 * 下一次建置就不會再輸出聖誕樹與下雪，不必改版面。
 */
export const christmasOn = false;

export function christmasEnabled(): boolean {
	return christmasOn;
}
