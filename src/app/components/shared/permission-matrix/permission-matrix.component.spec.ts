import { buildPermissionRows, hasAnyPermission } from './permission-matrix.component';
import { PublishedModel } from '../../../services/published-model.service';
import { ModelPermission } from '../../../services/permission.service';

describe('permission matrix rows', () => {
  const models = [{ typeName: 'Musteri' }, { typeName: 'Siparis' }] as PublishedModel[];

  it('one row per model, existing permissions matched case-insensitively, the rest off', () => {
    const existing = [{ modelName: 'musteri', canRead: true, canViewWorkflow: true }] as ModelPermission[];
    const [musteri, siparis] = buildPermissionRows(models, existing);

    expect(musteri.modelName).toBe('Musteri');
    expect(musteri.canRead).toBeTrue();
    expect(musteri.canViewWorkflow).toBeTrue();
    expect(musteri.canDelete).toBeFalse();
    expect(musteri.dirty).toBeFalse();
    expect(hasAnyPermission(musteri)).toBeTrue();
    expect(hasAnyPermission(siparis)).toBeFalse();
  });
});
