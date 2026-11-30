import { Translations } from './translations.model';

/**
 * Static texts specific to the role (RBAC) and per-user permission management screens.
 * Used in the `role-list`, `role-detail`, `user-permission-list`, `user-permission-detail`
 * components. General keys already defined in `common.i18n.ts`
 * (save, cancel, delete, edit etc.) are not redefined here.
 */
export const PERMISSION_I18N: Translations = {
  // ── role-list.component ──
  'role.list.title': { tr: 'Roller', en: 'Roles' },
  'role.list.panelTitle': { tr: 'Roller', en: 'Roles' },
  'role.list.loading': { tr: 'Roller yükleniyor...', en: 'Loading roles...' },
  'role.list.emptyTitle': { tr: 'Henüz isimli rol oluşturulmadı', en: 'No named role has been created yet' },
  'role.list.emptyHint': { tr: '"Ekle" butonuyla ilk rolü oluşturun.', en: 'Use the "Add" button to create the first role.' },
  'role.list.addFirst': { tr: 'İlk Rolü Ekle', en: 'Add First Role' },
  'role.list.tableLabel': { tr: 'Roller', en: 'Roles' },
  'role.list.colMember': { tr: 'Üye', en: 'Members' },
  'role.list.colPermittedModel': { tr: 'İzinli Model', en: 'Permitted Models' },
  'role.list.rowAriaLabel': { tr: '{name} detayını aç', en: 'Open {name} details' },
  'role.list.editAriaLabel': { tr: 'Rolü düzenle', en: 'Edit role' },
  'role.list.deleteAriaLabel': { tr: 'Rolü sil', en: 'Delete role' },
  'role.list.loadError': { tr: 'Rol listesi yüklenemedi.', en: 'Failed to load role list.' },
  'role.list.deleteConfirmTitle': { tr: 'Rolü sil', en: 'Delete role' },
  'role.list.deleteConfirm': {
    tr: "'{name}' rolünü silmek istediğinize emin misiniz? Bu işlem rolün tüm üyelik ve izin kayıtlarını da kaldırır.",
    en: "Are you sure you want to delete the role '{name}'? This will also remove all membership and permission records of the role."
  },
  'role.list.deleteError': { tr: 'Rol silinemedi.', en: 'Failed to delete role.' },

  // ── role-detail.component ──
  'role.detail.breadcrumb': { tr: 'Roller', en: 'Roles' },
  'role.detail.newBreadcrumb': { tr: 'Yeni', en: 'New' },
  'role.detail.newTitle': { tr: 'Yeni Rol', en: 'New Role' },
  'role.detail.backToList': { tr: 'Listeye Dön', en: 'Back to List' },
  'role.detail.nameLabel': { tr: 'Rol adı', en: 'Role name' },
  'role.detail.namePlaceholder': { tr: 'Rol adı…', en: 'Role name…' },
  'role.detail.creating': { tr: 'Oluşturuluyor…', en: 'Creating…' },
  'role.detail.creatingAriaLabel': { tr: 'Oluşturuluyor', en: 'Creating' },
  'role.detail.loadingAriaLabel': { tr: 'Yükleniyor', en: 'Loading' },
  'role.detail.notFoundTitle': { tr: 'Rol bulunamadı', en: 'Role not found' },
  'role.detail.backToRoles': { tr: "Roller'e Dön", en: 'Back to Roles' },
  'role.detail.memberCount': { tr: '{count} üye', en: '{count} members' },
  'role.detail.renameSectionTitle': { tr: 'Rol Adı', en: 'Role Name' },
  'role.detail.deleteRole': { tr: 'Rolü Sil', en: 'Delete Role' },
  'role.detail.landingSectionTitle': { tr: 'Açılış Sayfası', en: 'Landing Page' },
  'role.detail.landingHelp': {
    tr: 'Bu role üye kullanıcılar giriş yaptıktan sonra seçilen sayfaya yönlendirilir. Boş bırakılırsa varsayılan (Modeller) sayfası kullanılır.',
    en: 'Users who are members of this role are redirected to the selected page after logging in. If left empty, the default (Models) page is used.'
  },
  'role.detail.landingDefaultOption': { tr: 'Varsayılan (Modeller)', en: 'Default (Models)' },
  'role.detail.landingModels': { tr: 'Modeller', en: 'Models' },
  'role.detail.landingReports': { tr: 'Raporlar', en: 'Reports' },
  'role.detail.landingDashboardList': { tr: 'Dashboard Listesi', en: 'Dashboard List' },
  'role.detail.landingDashboardOption': { tr: 'Dashboard: {name}', en: 'Dashboard: {name}' },
  'role.detail.tabsAriaLabel': { tr: 'Rol detay sekmeleri', en: 'Role detail tabs' },
  'role.detail.usersTab': { tr: 'Kullanıcılar', en: 'Users' },
  'role.detail.modelsTab': { tr: 'İzin Verilen Modeller', en: 'Permitted Models' },
  'role.detail.membersPanelLabel': { tr: 'Rol üyeleri', en: 'Role members' },
  'role.detail.selectUserPlaceholder': { tr: 'Kullanıcı seçin…', en: 'Select a user…' },
  'role.detail.addingAriaLabel': { tr: 'Ekleniyor', en: 'Adding' },
  'role.detail.addUser': { tr: 'Kullanıcı Ekle', en: 'Add User' },
  'role.detail.membersTableLabel': { tr: 'Rol üyeleri', en: 'Role members' },
  'role.detail.colFullName': { tr: 'Ad Soyad', en: 'Full Name' },
  'role.detail.colEmail': { tr: 'E-posta', en: 'Email' },
  'role.detail.colAction': { tr: 'İşlem', en: 'Action' },
  'role.detail.adminBadge': { tr: 'Admin', en: 'Admin' },
  'role.detail.removingAriaLabel': { tr: 'Çıkarılıyor', en: 'Removing' },
  'role.detail.removeMember': { tr: 'Çıkar', en: 'Remove' },
  'role.detail.noMembers': { tr: 'Bu role henüz üye eklenmedi.', en: 'No members have been added to this role yet.' },
  'role.detail.permittedModelsPanelLabel': { tr: 'İzin verilen modeller', en: 'Permitted models' },
  'role.detail.prevPageAriaLabel': { tr: 'Önceki sayfa', en: 'Previous page' },
  'role.detail.nextPageAriaLabel': { tr: 'Sonraki sayfa', en: 'Next page' },

  // role-detail.component.ts — short permission badge labels (permSummary)

  // role-detail.component.ts — notification/validation messages
  'role.detail.nameEmpty': { tr: 'Rol adı boş olamaz.', en: 'Role name cannot be empty.' },
  'role.detail.createError': { tr: 'Rol oluşturulamadı.', en: 'Failed to create role.' },
  'role.detail.notFound': { tr: 'Rol bulunamadı.', en: 'Role not found.' },
  'role.detail.loadError': { tr: 'Rol yüklenemedi.', en: 'Failed to load role.' },
  'role.detail.renameError': { tr: 'Rol adı güncellenemedi.', en: 'Failed to update role name.' },
  'role.detail.landingPageError': { tr: 'Açılış sayfası güncellenemedi.', en: 'Failed to update landing page.' },
  'role.detail.deleteConfirmTitle': { tr: 'Rolü sil', en: 'Delete role' },
  'role.detail.deleteConfirm': {
    tr: "'{name}' rolünü silmek istediğinize emin misiniz? Bu işlem rolün tüm üyelik ve izin kayıtlarını da kaldırır.",
    en: "Are you sure you want to delete the role '{name}'? This will also remove all membership and permission records of the role."
  },
  'role.detail.deleteError': { tr: 'Rol silinemedi.', en: 'Failed to delete role.' },
  'role.detail.membersLoadError': { tr: 'Rol üyeleri yüklenemedi.', en: 'Failed to load role members.' },
  'role.detail.addMemberError': { tr: 'Kullanıcı eklenemedi.', en: 'Failed to add user.' },
  'role.detail.removeMemberError': { tr: 'Kullanıcı rolden çıkarılamadı.', en: 'Failed to remove user from role.' },
  'role.detail.permissionsLoadError': { tr: 'Rol izinleri yüklenemedi.', en: 'Failed to load role permissions.' },

  // ── user-permission-list.component ──
  'permission.list.title': { tr: 'Kullanıcı Yetkileri', en: 'User Permissions' },
  'permission.list.panelTitle': { tr: 'Kullanıcılar', en: 'Users' },
  'permission.list.loading': { tr: 'Kullanıcılar yükleniyor...', en: 'Loading users...' },
  'permission.list.emptyTitle': { tr: 'Kayıtlı kullanıcı bulunamadı', en: 'No registered users found' },
  'permission.list.tableLabel': { tr: 'Kullanıcılar', en: 'Users' },
  'permission.list.colFullName': { tr: 'Ad Soyad', en: 'Full Name' },
  'permission.list.colEmail': { tr: 'E-posta', en: 'Email' },
  'permission.list.colPermittedModel': { tr: 'İzinli Model', en: 'Permitted Models' },
  'permission.list.rowAriaLabel': { tr: '{name} detayını aç', en: 'Open {name} details' },
  'permission.list.adminBadge': { tr: 'Admin', en: 'Admin' },
  'permission.list.allModels': { tr: 'Tümü', en: 'All' },
  'permission.list.loadError': { tr: 'Kullanıcı listesi yüklenemedi.', en: 'Failed to load user list.' },

  // ── user-permission-detail.component ──
  'permission.detail.breadcrumb': { tr: 'Kullanıcı Yetkileri', en: 'User Permissions' },
  'permission.detail.fallbackBreadcrumb': { tr: 'Detay', en: 'Detail' },
  'permission.detail.loadingAriaLabel': { tr: 'Yükleniyor', en: 'Loading' },
  'permission.detail.notFoundTitle': { tr: 'Kullanıcı bulunamadı', en: 'User not found' },
  'permission.detail.backToUsers': { tr: "Kullanıcılar'a Dön", en: 'Back to Users' },
  'permission.detail.backToList': { tr: 'Listeye Dön', en: 'Back to List' },
  'permission.detail.adminSectionTitle': { tr: 'Admin Rolü', en: 'Admin Role' },
  'permission.detail.grantAdmin': { tr: 'Bu kullanıcıya admin yetkisi ver', en: 'Grant this user admin privileges' },
  'permission.detail.savingAriaLabel': { tr: 'Kaydediliyor', en: 'Saving' },
  'permission.detail.adminHelp': { tr: 'Admin, tüm model ve platform özelliklerine erişir.', en: 'Admin has access to all model and platform features.' },
  'permission.detail.adminHelpStrong': { tr: 'Rol değişikliği kullanıcının yeni girişinde etkinleşir.', en: 'The role change takes effect the next time the user logs in.' },
  'permission.detail.permSectionTitle': { tr: 'İzin Verilen Modeller', en: 'Permitted Models' },
  'permission.detail.adminInfo': {
    tr: 'Bu kullanıcı admin olduğundan tüm modellere tam erişimi vardır. İzin listesi uygulanmaz.',
    en: 'Since this user is an admin, they have full access to all models. The permission list does not apply.'
  },
  'permission.detail.prevPageAriaLabel': { tr: 'Önceki sayfa', en: 'Previous page' },
  'permission.detail.nextPageAriaLabel': { tr: 'Sonraki sayfa', en: 'Next page' },

  // user-permission-detail.component.ts — short permission badge labels (permSummary)

  // user-permission-detail.component.ts — notification/validation messages
  'permission.detail.notFound': { tr: 'Kullanıcı bulunamadı.', en: 'User not found.' },
  'permission.detail.loadError': { tr: 'Kullanıcı yüklenemedi.', en: 'Failed to load user.' },
  'permission.detail.adminUpdateError': { tr: 'Admin rolü güncellenemedi.', en: 'Failed to update admin role.' },
  'permission.detail.permissionsLoadError': { tr: 'İzin bilgileri yüklenemedi.', en: 'Failed to load permission information.' },
  // Model permission guard (guards/model-permission.guard.ts) — warning when access is denied.
  'permission.guard.denied': { tr: "'{model}' modeli için {action} yetkiniz yok.", en: "You do not have {action} permission for the '{model}' model." },
  'permission.guard.deniedGeneric': { tr: 'Bu modele erişim yetkiniz yok.', en: 'You do not have access to this model.' },
  'permission.guard.action.read': { tr: 'okuma', en: 'read' },
  'permission.guard.action.create': { tr: 'kayıt ekleme', en: 'create' },
  'permission.guard.action.update': { tr: 'güncelleme', en: 'update' },
  'permission.guard.action.delete': { tr: 'silme', en: 'delete' },

  // ── Permission matrix (role and user permission screens) ──
  'permission.matrix.backToModels': { tr: '← Modellere dön', en: '← Back to models' },
  'permission.matrix.clearSearch': { tr: 'Aramayı Temizle', en: 'Clear Search' },
  'permission.matrix.loadingAriaLabel': { tr: 'Yükleniyor', en: 'Loading' },
  'permission.matrix.modelRangeLabel': { tr: '{start}–{end} / {total} model', en: '{start}–{end} / {total} models' },
  'permission.matrix.modelRowAriaLabel': { tr: '{name} izinlerini düzenle', en: 'Edit permissions for {name}' },
  'permission.matrix.modelSearchAriaLabel': { tr: 'Model ara', en: 'Search model' },
  'permission.matrix.modelSearchPlaceholder': { tr: 'Model ara…', en: 'Search model…' },
  'permission.matrix.noPermission': { tr: 'İzin yok', en: 'No permission' },
  'permission.matrix.noPublishedModels': { tr: 'Sistemde henüz yayınlanmış model bulunmuyor.', en: 'There are no published models in the system yet.' },
  'permission.matrix.noSearchResult': { tr: '"{term}" için sonuç bulunamadı.', en: 'No results found for "{term}".' },
  'permission.matrix.paginationAriaLabel': { tr: 'Model sayfalama', en: 'Model pagination' },
  'permission.matrix.permCreate': { tr: 'Ekleme', en: 'Create' },
  'permission.matrix.permDelete': { tr: 'Silme', en: 'Delete' },
  'permission.matrix.permOwnOnly': { tr: 'Sadece kendi kayıtları', en: 'Own records only' },
  'permission.matrix.permRead': { tr: 'Okuma', en: 'Read' },
  'permission.matrix.permShowInNav': { tr: 'Navigasyonda göster', en: 'Show in navigation' },
  'permission.matrix.permUpdate': { tr: 'Güncelleme', en: 'Update' },
  'permission.matrix.permViewWorkflow': { tr: 'Akışı görüntüle', en: 'View workflow' },
  'permission.matrix.permViewWorkflowHint': {
    tr: 'Kayıt ekranında iş akışının ilerlediği adımları, kimin onayladığını ve kimin onayının beklendiğini görür. Okuma izniyle birlikte geçerlidir. Akışı başlatan ve akışta görevi olan kişiler bu izin olmadan da görür.',
    en: 'Sees on the record screen how far the workflow has progressed, who approved and whose approval is pending. Applies together with Read. The person who started the workflow and anyone with a task in it can see it without this permission.'
  },
  'permission.matrix.saveModelPermissions': { tr: 'Bu Model İzinlerini Kaydet', en: 'Save This Model’s Permissions' },
  'permission.matrix.savingAriaLabel': { tr: 'Kaydediliyor', en: 'Saving' },
  'permission.matrix.savingEllipsis': { tr: 'Kaydediliyor…', en: 'Saving…' },
  'permission.matrix.summaryRead': { tr: 'Oku', en: 'Read' },
  'permission.matrix.summaryCreate': { tr: 'Ekle', en: 'Create' },
  'permission.matrix.summaryUpdate': { tr: 'Güncelle', en: 'Update' },
  'permission.matrix.summaryDelete': { tr: 'Sil', en: 'Delete' },
  'permission.matrix.summaryNav': { tr: 'Nav', en: 'Nav' },
  'permission.matrix.summaryOwn': { tr: 'Kendi', en: 'Own' },
  'permission.matrix.summaryWorkflow': { tr: 'Akış', en: 'Workflow' },
  'permission.matrix.permissionsSaved': { tr: 'Model izinleri kaydedildi.', en: 'Model permissions saved.' },
  'permission.matrix.permissionsSaveError': { tr: '{modelName} izinleri kaydedilemedi.', en: 'Failed to save permissions for {modelName}.' },
};
