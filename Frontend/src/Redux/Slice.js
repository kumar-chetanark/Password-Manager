import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:5000/api/items";

// --- 1. ASYNCHRONOUS THUNKS (Database Actions) ---

// Action to fetch all items from MongoDB when the app starts up
export const fetchItemsFromDb = createAsyncThunk('vault/fetchItems', async () => {
  const response = await fetch(API_URL);
  const data = await response.json();
  return data; // Sends the array directly down to extraReducers
});

// Action to save a new item permanently to MongoDB
export const addItemToDb = createAsyncThunk('vault/addItem', async (formData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData) // Converts your frontend form into a backend-readable string
  });
  const data = await response.json();
  return data; // Sends the newly saved document (with its new database _id) down
});

// Save updates/favorites permanently to database
export const updateItemInDb = createAsyncThunk('vault/updateItem', async (updatedItem) => {
  const response = await fetch(`${API_URL}/${updatedItem._id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedItem)
  });
  return await response.json(); // Returns the updated database item object
});

// Delete item permanently from database
export const deleteItemFromDb = createAsyncThunk('vault/deleteItem', async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  return id; // Return the deleted ID down to our state array slice
});


// --- 2. THE SLICE CORE ---

const vaultSlice = createSlice({
  name: "vault",
  initialState: {
    items: [], // Populated by MongoDB now
    selectedItem: null, 
    searchTerm: "",
    selectedCategory: "All Items",
    status: "idle" // Tracks the loading state of your network requests
  },

  // Reducers managing instant local client-side UI configurations
  reducers: {
    setSelectedItem: (state, action) => {
      state.selectedItem = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.selectedItem = null; 
    }
  },

  // Intercepting successful backend data mutations
  extraReducers: (builder) => {
    builder
      // 1. Handle database items loading into your application
      .addCase(fetchItemsFromDb.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = "succeeded";
      })
      // 2. Handle appending a new item to your UI list after MongoDB confirms it saved safely
      .addCase(addItemToDb.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      
      // 3. LISTEN FOR SUCCESSFUL UPDATE (Auto-save & Favorite toggles)
      .addCase(updateItemInDb.fulfilled, (state, action) => {
        const updatedRecord = action.payload;
        
        // Update item inside the main display array list
        state.items = state.items.map((item) => 
          item._id === updatedRecord._id ? updatedRecord : item
        );
        
        // Sync active selection details view state pointer live
        if (state.selectedItem && state.selectedItem._id === updatedRecord._id) {
          state.selectedItem = updatedRecord;
        }
      })
      
      // 4. LISTEN FOR SUCCESSFUL DELETIONS
      .addCase(deleteItemFromDb.fulfilled, (state, action) => {
        const deletedId = action.payload;
        
        // Remove item out of local display array state filter
        state.items = state.items.filter((item) => item._id !== deletedId);
        
        // Clear viewport window if active card was targeted
        if (state.selectedItem && state.selectedItem._id === deletedId) {
          state.selectedItem = null;
        }
      });
  }
});

// Export your normal synchronous actions
export const {
  setSelectedItem,
  setSearchTerm,
  setSelectedCategory
} = vaultSlice.actions;

export default vaultSlice.reducer;