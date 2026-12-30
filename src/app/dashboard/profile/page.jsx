"use client";

import { useState } from "react";
import { districts } from "@/data/krishihaat";
import { toast } from "sonner";

export default function ProfilePage() {
  const [role] = useState("user");
  function submit(event) { event.preventDefault(); toast.success("Profile updated."); }
  return <div><div className="dashboard-heading"><div><p>Account settings</p><h1>Profile</h1></div></div><section className="dashboard-panel form-panel"><form className="auth-form" onSubmit={submit}><div className="profile-editor"><span className="profile-large">M</span><div><strong>Profile photo</strong><small>PNG or JPG, hosted via an image service</small></div></div><div className="form-grid"><label><span>Name</span><input defaultValue="Mina Rahman" /></label><label><span>Email</span><input defaultValue="mina@buyer.test" readOnly /></label><label><span>Phone</span><input defaultValue="+8801700000000" /></label><label><span>District</span><select defaultValue="Dhaka">{districts.map((district)=><option key={district}>{district}</option>)}</select></label><label className="full-field"><span>Photo URL</span><input type="url" placeholder="https://..." /></label><label className="full-field"><span>Address</span><textarea defaultValue="Dhanmondi, Dhaka" /></label>{role==="operator"&&<label className="full-field"><span>Farm name</span><input /></label>}</div><button className="button button-primary">Save changes</button></form></section></div>;
}
