import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { User, Mail, Shield, Lock, Save } from "lucide-react";
import { getProfile, updateProfile, changePassword } from "../api/profileApi";

export default function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    role: "",
  });

  const [password, setPassword] = useState({
    oldPassword: "",
    newPassword: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await getProfile();
      setProfile(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const saveProfile = async () => {
    try {
      await updateProfile(profile);
      alert("Profile Updated Successfully");
    } catch {
      alert("Update Failed");
    }
  };

  const updatePassword = async () => {
    try {
      await changePassword(password);
      alert("Password Changed");
      setPassword({
        oldPassword: "",
        newPassword: "",
      });
    } catch {
      alert("Password Change Failed");
    }
  };

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Profile Card */}

        <div className="bg-white rounded-2xl shadow p-6">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center">
              <User size={50} className="text-indigo-600" />
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label>Name</label>

              <input
                className="w-full border rounded-lg p-3 mt-1"
                value={profile.name}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    name: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label>Email</label>

              <input
                className="w-full border rounded-lg p-3 mt-1"
                value={profile.email}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    email: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label>Role</label>

              <input
                className="w-full border rounded-lg p-3 mt-1 bg-gray-100"
                value={profile.role}
                disabled
              />
            </div>

            <button
              onClick={saveProfile}
              className="bg-indigo-600 text-white w-full py-3 rounded-lg flex justify-center gap-2"
            >
              <Save size={20} />
              Save Profile
            </button>
          </div>
        </div>

        {/* Password */}

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-5">Change Password</h2>

          <div className="space-y-5">
            <div>
              <label>Old Password</label>

              <input
                type="password"
                className="w-full border rounded-lg p-3 mt-1"
                value={password.oldPassword}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    oldPassword: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label>New Password</label>

              <input
                type="password"
                className="w-full border rounded-lg p-3 mt-1"
                value={password.newPassword}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    newPassword: e.target.value,
                  })
                }
              />
            </div>

            <button
              onClick={updatePassword}
              className="bg-green-600 text-white w-full py-3 rounded-lg flex justify-center gap-2"
            >
              <Lock size={20} />
              Change Password
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
