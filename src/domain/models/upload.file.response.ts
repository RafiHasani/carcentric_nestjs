class UploadFileResponseModel {
  fileName?: string;
  fileKey?: string;
  uploadUrl?: string;
  downloadUrl?: string;
  data?: unknown;
  status?: number;
  error?: string;

  constructor(data: Partial<UploadFileResponseModel>) {
    Object.assign(this, data);
  }
}

export default UploadFileResponseModel;
