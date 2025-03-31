import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Setting, SettingName, UpdateSettingPayload } from "@renderer/types/settings";

export type SortBy = "author" | "title";

export interface SettingsState {
    loading: boolean
    sortBy: SortBy
}

const initialState = {
    loading: false,
    sortBy: "title"
}

export const updateSetting = createAsyncThunk<
  UpdateSettingPayload,          // Return type
  UpdateSettingPayload           // Argument type
>(
  'settings/update',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      await window.api.updateSetting(payload);
      dispatch(loadSetting(payload.settingName))
      return payload;
    } catch (error: any) {
      return rejectWithValue("Failed to update setting");
    }
  }
);

export const loadSetting = createAsyncThunk<
    Setting,
    SettingName
>(
    'settings/get-setting',
    async (payload, { rejectWithValue }) => {
        try {
            const result: Setting = await window.api.getSetting(payload);
            if (!result.key || !result.value) {
                throw new Error("Failed to load setting");
            }
            return result;
        } catch (error: any) {
            return rejectWithValue(`Failed to load setting ${payload}, error: ${error}`)
        }
    }
)

export const settingSlice = createSlice({
    name: 'Settings',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Update Setting
        builder.addCase(updateSetting.pending, (state) => {
            state.loading = true
        });
        builder.addCase(updateSetting.fulfilled, (state, action: PayloadAction<UpdateSettingPayload>) => {
            state.loading = false
        });
        builder.addCase(updateSetting.rejected, (state) => {
            state.loading = false;
            console.error("[FAILED TO UPDATE SETTING]")
        });
        // GetSetting
        builder.addCase(loadSetting.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(loadSetting.fulfilled, (state, action: PayloadAction<Setting>) => {
            const { key, value } = action.payload;
            state.loading = false;

            switch(key) {
                case 'sort_by': state.sortBy = value as SortBy;
                // Add more keys explicitly here if needed in the future
            }
        
        });
        builder.addCase(loadSetting.rejected, (state, action) => {
            state.loading = false;
            console.error(`[FAILED TO RETRIEVE SETTING]: ${action.payload}`)
        })
    }
})

export const {} = settingSlice.actions;
export default settingSlice.reducer;