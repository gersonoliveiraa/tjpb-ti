export interface Apk { arquivo: string; versao: string; bytes: number; androidMinimo: string }
/** Sem APK, o app não oferece o download. Para publicar um, siga android/README.md e preencha aqui. */
export const APK: Apk | null = null as Apk | null
