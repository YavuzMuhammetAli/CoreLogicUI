import { Translations } from './translations.model';

/**
 * Common texts shared by all screens (buttons, states, general messages).
 * Screen-specific translation files do not redefine these keys; they use them directly.
 */
export const COMMON_I18N: Translations = {
  'system.forbidden.eyebrow': { tr: 'Erişim yok', en: 'No access' },
  'system.forbidden.title': { tr: 'Bu sayfayı görme yetkiniz yok', en: 'You do not have access to this page' },
  'system.forbidden.message': { tr: 'Oturumunuz açık; bu işlem için gereken izin hesabınızda tanımlı değil. Gerekiyorsa yöneticinizden izin isteyin.', en: 'You are still signed in; your account does not have the permission this requires. Ask your administrator if you need it.' },
  'system.not-found.eyebrow': { tr: 'Sayfa bulunamadı', en: 'Page not found' },
  'system.not-found.title': { tr: 'Aradığınız sayfa yok', en: 'This page does not exist' },
  'system.not-found.message': { tr: 'Adres yanlış yazılmış ya da sayfa kaldırılmış olabilir.', en: 'The address may be mistyped or the page may have been removed.' },
  'system.error.eyebrow': { tr: 'Hata', en: 'Error' },
  'system.error.title': { tr: 'Beklenmeyen bir hata oluştu', en: 'Something went wrong' },
  'system.error.message': { tr: 'Sayfayı yenileyip tekrar deneyin. Sorun sürerse yöneticinize başvurun.', en: 'Reload the page and try again. If it keeps happening, contact your administrator.' },
  'system.update.eyebrow': { tr: 'Yeni sürüm', en: 'New version' },
  'system.update.title': { tr: 'Uygulamanın yeni bir sürümü yayınlandı', en: 'A new version of the app was released' },
  'system.update.message': { tr: 'Açık sayfa eski sürüme ait. Devam etmek için sayfayı yenileyin.', en: 'The open page belongs to the old version. Reload to continue.' },
  'system.reload': { tr: 'Sayfayı yenile', en: 'Reload page' },
  'system.home': { tr: 'Ana sayfa', en: 'Home' },
  'common.save': { tr: 'Kaydet', en: 'Save' },
  'common.cancel': { tr: 'Vazgeç', en: 'Cancel' },
  'common.delete': { tr: 'Sil', en: 'Delete' },
  'common.deleteAnyway': { tr: 'Yine de Sil', en: 'Delete Anyway' },
  'common.edit': { tr: 'Düzenle', en: 'Edit' },
  'common.add': { tr: 'Ekle', en: 'Add' },
  'common.new': { tr: 'Yeni', en: 'New' },
  'common.close': { tr: 'Kapat', en: 'Close' },
  'common.paginationAria': { tr: 'Sayfalar', en: 'Pages' },
  'common.prevPage': { tr: 'Önceki sayfa', en: 'Previous page' },
  'common.nextPage': { tr: 'Sonraki sayfa', en: 'Next page' },
  'common.reload': { tr: 'Yeniden yükle', en: 'Reload' },
  'common.definitionConflict': { tr: 'Bu tanım siz düzenlerken başka biri tarafından kaydedildi; değişiklikleriniz kaydedilmedi. Not alın ve yeniden yükleyin.', en: 'Someone else saved this while you were editing; your changes were not saved. Note them and reload.' },
  'common.leaveTitle': { tr: 'Kaydedilmemiş değişiklikler var', en: 'You have unsaved changes' },
  'common.leaveMessage': { tr: 'Bu sayfadan ayrılırsanız yaptığınız değişiklikler kaybolur.', en: 'If you leave this page, your changes will be lost.' },
  'common.leaveConfirm': { tr: 'Kaydetmeden çık', en: 'Leave without saving' },
  'common.back': { tr: 'Geri', en: 'Back' },
  'common.search': { tr: 'Ara', en: 'Search' },
  'common.filter': { tr: 'Filtrele', en: 'Filter' },
  'common.loading': { tr: 'Yükleniyor…', en: 'Loading…' },
  'common.noData': { tr: 'Kayıt bulunamadı.', en: 'No records found.' },
  'common.yes': { tr: 'Evet', en: 'Yes' },
  'common.no': { tr: 'Hayır', en: 'No' },
  'common.actions': { tr: 'İşlemler', en: 'Actions' },
  'common.status': { tr: 'Durum', en: 'Status' },
  'common.name': { tr: 'Ad', en: 'Name' },
  'common.description': { tr: 'Açıklama', en: 'Description' },
  'common.confirm': { tr: 'Onayla', en: 'Confirm' },
  'common.required': { tr: 'Bu alan zorunludur.', en: 'This field is required.' },
  'common.export': { tr: 'Dışa Aktar', en: 'Export' },
  'common.refresh': { tr: 'Yenile', en: 'Refresh' },
  'common.active': { tr: 'Aktif', en: 'Active' },
  'common.inactive': { tr: 'Pasif', en: 'Inactive' },
  // Last-resort text used when the server error message is empty.
  'common.error': { tr: 'Bir hata oluştu.', en: 'An error occurred.' },
  'common.rateLimited': { tr: 'Çok fazla istek gönderildi. Lütfen biraz bekleyip yeniden deneyin.', en: 'Too many requests. Please wait a moment and try again.' },
  'common.maintenance': { tr: 'Bakım', en: 'Maintenance' },

  // confirm-dialog.component.html — static texts of the shared confirmation modal
  'confirm.usageIntro': { tr: "'{name}' kullanılıyor:", en: "'{name}' is in use:" },
  'confirm.usageReports': { tr: 'Raporlarda:', en: 'In reports:' },
  'confirm.usageDashboards': { tr: 'Dashboardlarda:', en: 'In dashboards:' },
  'confirm.usageWarning': {
    tr: 'Yukarıdaki rapor ve dashboardlar da modelle birlikte pasife alınacak. Emin misiniz?',
    en: 'The reports and dashboards listed above will also be deactivated along with the model. Are you sure?'
  }
};
