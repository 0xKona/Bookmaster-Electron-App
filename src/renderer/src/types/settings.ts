export type SettingName = 'sort_by'; // Add more as needed

export interface UpdateSettingPayload {
  settingName: SettingName;
  settingValue: any;
}

export interface Setting {
  key: SettingName;
  value: any;
}