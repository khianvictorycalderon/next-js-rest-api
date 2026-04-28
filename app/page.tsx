'use client';
import axios from "axios";
import { HTMLInputTypeAttribute, useEffect, useState } from "react";

/*
  NOTE:
  This could have been separated into multiple files, 
  but the main point of this project is backend, not frontend, 
  but that doesn't mean the frontend is not optimized.

  Frontend and Backend are optimized and adheres to modern web
  standards and practices with less code as much as possible.
*/

// =========================================
// UNIVERSAL ACTION STATE (FOR ALL METHODS)
// =========================================
type ActionState = "active" | "sending";

interface UniversalStates {
  post_method: ActionState;
  get_all_method: ActionState;
  patch_method: ActionState;
  delete_method: ActionState;
}

const UNIVERSAL_ACTION_STATES_INITIAL_VALUES: UniversalStates = {
  post_method: "active",
  get_all_method: "active",
  patch_method: "active",
  delete_method: "active"
};

// =========================================
// FETCHED DATA (From backend)
// =========================================
interface User {
  id: number;
  first_name: string;
  last_name: string;
  age: number;
}

// =========================================
// PATCH and DELETE DATA
// =========================================
interface PatchDeleteInputProps {
  id: number | undefined;
  first_name: string;
  last_name: string;
  age: number | undefined;
}

const PATCH_DELETE_INPUT_INITIAL: PatchDeleteInputProps = {
  id: undefined,
  first_name: "",
  last_name: "",
  age: undefined
};

interface UserPatchData {
  first_name?: string;
  last_name?: string;
  age?: number | undefined;
}

// =========================================
// FEEDBACK LABEL (FOR DEFAULT, SUCCESS, OR ERROR MESSAGE)
// =========================================
interface FeedbackLabelProps {
  default: string;
  success: string;
  error: string;
}

const FEEDBACK_LABEL: FeedbackLabelProps = {
  default: "text-neutral-500",
  success: "text-green-600 font-semibold",
  error: "text-red-500 font-semibold"
};

interface FeedbackLabelStructureProps {
  message: string;
  status: keyof FeedbackLabelProps;
}

interface UniversalFeedbackLabelProps {
  post_method: FeedbackLabelStructureProps;
  get_method: FeedbackLabelStructureProps;
  get_all_method: FeedbackLabelStructureProps;
  patch_method: FeedbackLabelStructureProps;
  delete_method: FeedbackLabelStructureProps;
}

// All empty messages at first
const UNIVERSAL_FEEDBACK_LABEL_INITIAL_VALUES: UniversalFeedbackLabelProps = {
  post_method: {
    message: "",
    status: "default"
  },
  get_method: {
    message: "",
    status: "default"
  },
  get_all_method: {
    message: "",
    status: "default"
  },
  patch_method: {
    message: "",
    status: "default"
  },
  delete_method: {
    message: "",
    status: "default"
  }
}

// =========================================
// INPUT
// =========================================
interface InputProps {
  first_name: string;
  last_name: string;
  age: number | undefined;
}

const INPUT_INITIAL_VALUES: InputProps = {
  first_name: "",
  last_name: "",
  age: undefined
};

interface InputComponentProps {
  value: string | number | undefined;
  setValue: React.Dispatch<React.SetStateAction<InputProps>>;
  label: string;
  id: string;
  type: HTMLInputTypeAttribute;
  input_field: keyof InputProps;
  isDisabled: boolean;
}

const InputComponent = ({
  value,
  setValue,
  label,
  id,
  type,
  input_field,
  isDisabled = false
}: InputComponentProps) => {
  return (
    <div className="flex gap-2 items-center justify-center">
      <label className="flex-1 text-center" htmlFor={id}>{label}: </label>
      <input
        disabled={isDisabled}
        className="flex-1 rounded-md p-2 border-2 border-neutral-600 focus:border-black/0 text-neutral-800 focus:outline-none focus:ring-blue-600 focus:ring-2 disabled:cursor-not-allowed disabled:bg-neutral-300"
        type={type}
        id={id} 
        value={value} 
        onChange={(e) => setValue(prev => {
          let value;
          
          switch(type) {
            case "number":
              value = e.target.value === "" ? undefined : Number(e.target.value)
              break;
            default:
              value = e.target.value
              break;
          }
          
          return { ...prev, [input_field]: value }
        })} 
      />
    </div>
  )
}

// =========================================
// MAIN APPLICATION
// =========================================
export default function App() {

  // Universal variables
  const [universalStates, setUniversalStates] = useState<UniversalStates>(UNIVERSAL_ACTION_STATES_INITIAL_VALUES);
  const [universalFeedbackLabels, setUniversalFeedbackLabels] = useState<UniversalFeedbackLabelProps>(UNIVERSAL_FEEDBACK_LABEL_INITIAL_VALUES);

  // Input variables
  const [input, setInput] = useState<InputProps>(INPUT_INITIAL_VALUES);
  const INPUT_FIELDS: InputComponentProps[] = [
    {
      label: "First Name",
      value: input.first_name,
      setValue: setInput,
      id: "first-name-input",
      type: "text",
      input_field: "first_name",
      isDisabled: universalStates.post_method == "sending"
    },
    {
      label: "Last Name",
      value: input.last_name,
      setValue: setInput,
      id: "last-name-input",
      type: "text",
      input_field: "last_name",
      isDisabled: universalStates.post_method == "sending"
    },
    {
      label: "Age",
      value: input.age,
      setValue: setInput,
      id: "age-input",
      type: "number",
      input_field: "age",
      isDisabled: universalStates.post_method == "sending"
    }
  ];

  // ========================
  // POST METHOD
  // ========================
  const handlePostMethod = async(e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault(); // We don't want to refresh the page

    // Validation
    if (
      !input.first_name.trim() ||
      !input.last_name.trim() ||
      !input.age
    ) {
      setUniversalFeedbackLabels(prev => ({ ...prev, 
        post_method: {
          message: "Please fill all fields!",
          status: "error"
        }
      }));
      return;
    }

    // Disable the inputs
    setUniversalStates(prev => ({...prev, post_method: "sending"}));

    // Clear error first
    setUniversalFeedbackLabels(prev => ({ ...prev, 
      post_method: {
        message: "",
        status: "default"
      }
    }));

    try {

      setUniversalFeedbackLabels(prev => ({ ...prev, 
        post_method: {
          message: "Sending...",
          status: "default"
        }
      }));

      // Send request to backend
      await axios.post("/api/user", {
        first_name: input.first_name,
        last_name: input.last_name,
        age: input.age
      });

      setUniversalFeedbackLabels(prev => ({ ...prev, 
        post_method: {
          message: "User created successfully!",
          status: "success"
        }
      }));

      // Clears input
      setInput(INPUT_INITIAL_VALUES);
      handleGetAllMethod();

    } catch (e: unknown) {

      // For debugging purpose
      console.error(
        e instanceof Error
          ? e.message
          : String(e)
      );

      setUniversalFeedbackLabels(prev => ({ ...prev, 
        post_method: {
          message: "Failed to add new user",
          status: "error"
        }
      }));
    } finally {
      setUniversalStates(prev => ({...prev, post_method: "active"}));
    }
  }

  // ==================
  // GET METHOD (ALL)
  // ==================
  const [users, setUsers] = useState<User[]>([]);

  const handleGetAllMethod = async () => {
    setUniversalStates(prev => ({ ...prev, get_all_method: "sending" }));
      setUniversalFeedbackLabels(prev => ({
        ...prev,
        get_all_method: {
          message: "Fetching users...",
          status: "default"
        }
    }));

    try {
      const res = await axios.get("/api/user");

      setUsers(res.data.users);

      setUniversalFeedbackLabels(prev => ({
        ...prev,
        get_all_method: {
          message: "Users fetched successfully!",
          status: "success"
        }
      }));

    } catch (e: unknown) {

      console.error(e instanceof Error ? e.message : String(e));

      setUniversalFeedbackLabels(prev => ({
        ...prev,
        get_all_method: {
          message: "Failed to fetch users",
          status: "error"
        }
      }));

    } finally {
      setUniversalStates(prev => ({ ...prev, get_all_method: "active" }));
    }
  };
  useEffect(() => {
    handleGetAllMethod();
  }, []);

  // ==================
  // PATCH METHOD
  // ==================
  const [pdInput, setPdInput] = useState<PatchDeleteInputProps>(PATCH_DELETE_INPUT_INITIAL);
  const handlePatchMethod = async () => {
    if (!pdInput.id) {
      setUniversalFeedbackLabels(prev => ({
        ...prev,
        patch_method: { message: "ID is required", status: "error" }
      }));
      return;
    }

    setUniversalStates(prev => ({ ...prev, patch_method: "sending" }));

    setUniversalFeedbackLabels(prev => ({
      ...prev,
      patch_method: { message: "Updating user...", status: "default" }
    }));

    try {
      const payload: UserPatchData = {};

      if (pdInput.first_name.trim() !== "") {
        payload.first_name = pdInput.first_name;
      }

      if (pdInput.last_name.trim() !== "") {
        payload.last_name = pdInput.last_name;
      }

      if (pdInput.age !== undefined) {
        payload.age = pdInput.age;
      }

      await axios.patch(`/api/user/${pdInput.id}`, payload);

      setUniversalFeedbackLabels(prev => ({
        ...prev,
        patch_method: { message: "User updated!", status: "success" }
      }));

      setPdInput(PATCH_DELETE_INPUT_INITIAL);
      handleGetAllMethod();

    } catch (e: unknown) {
      console.error(String(e));

      setUniversalFeedbackLabels(prev => ({
        ...prev,
        patch_method: { message: "Update failed", status: "error" }
      }));
    } finally {
      setUniversalStates(prev => ({ ...prev, patch_method: "active" }));
    }
  };

  // ===================
  // DELETE METHOD
  // ===================
  const handleDeleteMethod = async () => {
    if (!pdInput.id) {
      setUniversalFeedbackLabels(prev => ({
        ...prev,
        delete_method: { message: "ID is required", status: "error" }
      }));
      return;
    }

    setUniversalStates(prev => ({ ...prev, delete_method: "sending" }));

    setUniversalFeedbackLabels(prev => ({
      ...prev,
      delete_method: { message: "Deleting user...", status: "default" }
    }));

    try {
      await axios.delete(`/api/user/${pdInput.id}`);

      setUniversalFeedbackLabels(prev => ({
        ...prev,
        delete_method: { message: "User deleted!", status: "success" }
      }));

      setPdInput(PATCH_DELETE_INPUT_INITIAL);
      handleGetAllMethod();

    } catch (e: unknown) {
      console.error(String(e));

      setUniversalFeedbackLabels(prev => ({
        ...prev,
        delete_method: { message: "Delete failed", status: "error" }
      }));
    } finally {
      setUniversalStates(prev => ({ ...prev, delete_method: "active" }));
    }
  };

  return (
    <div className="min-h-screen w-full bg-neutral-200 text-neutral-800 py-16">
      <div className="max-w-7xl mx-auto w-full flex flex-wrap gap-4 justify-center items-start">
        
        {/* POST METHOD CARD */}
        <div className="rounded-md shadow-lg p-4 bg-neutral-100 flex-1">
          <h2 className="italic text-2xl text-center">POST Method:</h2>
          <form onSubmit={handlePostMethod} className="flex flex-col gap-2 mt-2">
            {INPUT_FIELDS.map((item, index) => (
              <InputComponent
                key={`${item.label}-${index}`}
                label={item.label}
                setValue={item.setValue}
                value={item.value ?? ""}
                id={item.id}
                type={item.type}
                input_field={item.input_field}
                isDisabled={item.isDisabled}
              />
            ))}
            {universalFeedbackLabels.post_method.message && (
              <p className={`my-2 text-center ${FEEDBACK_LABEL[universalFeedbackLabels.post_method.status]}`}>
                {universalFeedbackLabels.post_method.message}
              </p>
            )}
            <input
              disabled={universalStates.post_method == "sending"}
              className="cursor-pointer px-6 py-2 rounded-md text-white bg-blue-600 hover:bg-blue-500 transition duration-300 disabled:bg-neutral-400 disabled:cursor-not-allowed"
              type="submit" 
              value="Add User" 
            />
          </form>
        </div>

        {/* GET METHOD (ALL) */}
        <div className="rounded-md shadow-lg p-4 bg-neutral-100 mt-4 flex-1">
          <h2 className="italic text-2xl text-center">GET ALL Users:</h2>

          <button
            onClick={handleGetAllMethod}
            disabled={universalStates.get_all_method === "sending"}
            className="w-full mt-2 px-6 py-2 rounded-md text-white bg-green-600 hover:bg-green-500 transition duration-300 disabled:bg-neutral-400"
          >
            Fetch Users
          </button>

          {universalFeedbackLabels.get_all_method.message && (
            <p className={`my-2 text-center ${FEEDBACK_LABEL[universalFeedbackLabels.get_all_method.status]}`}>
              {universalFeedbackLabels.get_all_method.message}
            </p>
          )}

          <div className="mt-4 flex flex-col gap-2">
            {users.length === 0 ? (
              <p className="text-center text-neutral-500">No users found</p>
            ) : (
              users.map(user => (
                <div key={user.id} className="border p-2 rounded-md bg-white">
                  <p><strong>ID:</strong> {user.id}</p>
                  <p><strong>First Name:</strong> {user.first_name}</p>
                  <p><strong>Last Name:</strong> {user.last_name}</p>
                  <p><strong>Age:</strong> {user.age}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* PATCH AND DELETE */}
        <div className="rounded-md shadow-lg p-4 bg-neutral-100 flex-1">
          <h2 className="italic text-2xl text-center">PATCH / DELETE User</h2>

          <div className="flex flex-col gap-2 mt-2">

            {/* ID */}
            <input
              className="p-2 border rounded-md"
              placeholder="User ID"
              type="number"
              value={pdInput.id ?? ""}
              onChange={(e) =>
                setPdInput(prev => ({
                  ...prev,
                  id: e.target.value === "" ? undefined : Number(e.target.value)
                }))
              }
            />

            {/* Optional fields */}
            <input
              className="p-2 border rounded-md"
              placeholder="First Name"
              value={pdInput.first_name}
              onChange={(e) =>
                setPdInput(prev => ({ ...prev, first_name: e.target.value }))
              }
            />

            <input
              className="p-2 border rounded-md"
              placeholder="Last Name"
              value={pdInput.last_name}
              onChange={(e) =>
                setPdInput(prev => ({ ...prev, last_name: e.target.value }))
              }
            />

            <input
              className="p-2 border rounded-md"
              placeholder="Age"
              type="number"
              value={pdInput.age ?? ""}
              onChange={(e) =>
                setPdInput(prev => ({
                  ...prev,
                  age: e.target.value === "" ? undefined : Number(e.target.value)
                }))
              }
            />

            <div className="flex gap-2">
              <button
                onClick={handlePatchMethod}
                disabled={universalStates.patch_method === "sending"}
                className="flex-1 px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-400 disabled:bg-neutral-400"
              >
                Update
              </button>

              <button
                onClick={handleDeleteMethod}
                disabled={universalStates.delete_method === "sending"}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-500 disabled:bg-neutral-400"
              >
                Delete
              </button>
            </div>

            {/* Feedback */}
            {["patch_method", "delete_method"].map((key) => {
              const k = key as keyof UniversalFeedbackLabelProps;
              return universalFeedbackLabels[k].message ? (
                <p
                  key={k}
                  className={`text-center ${FEEDBACK_LABEL[universalFeedbackLabels[k].status]}`}
                >
                  {universalFeedbackLabels[k].message}
                </p>
              ) : null;
            })}
          </div>
        </div>

      </div>
    </div>
  )
}