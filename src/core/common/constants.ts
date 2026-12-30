export class Constants {
  static readonly PASSWORD_REGEX =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,25}$/;
  static readonly MAX_LOGIN_ATTEMPTS = 5;
  static readonly PAGE_LIMIT = 12;
  static readonly ASC_SORT = 'asc';
  static readonly DESC_SORT = 'desc';
  static readonly usersProfileBucketPath = 'users';
  static readonly carsBucketPath = 'cars';
  static readonly carcentricBucket = 'carcentric';

  static readonly carsBrandsBucketPath = `${Constants.carsBucketPath}/brands`;
  static readonly usersDocumentBucketPath = `${Constants.usersProfileBucketPath}/documents`;

  static readonly usersProfileImagesBucketPath = `${Constants.usersProfileBucketPath}/images`;
}
