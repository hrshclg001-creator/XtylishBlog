import React from "react";
import { useCallback } from "react";
import { useForm } from "react-hook-form";
import service from "../../appwrite/config";
import { Button, Input, Select, RTE } from "../index";
import { Navigate, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function PostForm({ post }) {
  const { register, handleSubmit, watch, setValue, control, getValues } =
    useForm({
      defaultValues: {
        title: post?.title || "",
        slug: post?.slug || "",
        content: post?.content || "",
        status: post?.status || "active",
      },
    });

  const navigate = useNavigate();
  // User Identification: Yeh Redux store se active user ka data (userData) nikalta hai taaki pata chal sake ki post kaun likh raha hai.
  const userData = useSelector((state) => state.auth.userData);
  // Post Update Logic
  const submit = async (data) => {
    if (post) {
      // post = true he to iska matlab user kisi purani post par "Edit" click karke is page par aaya hai
      // 1. Agar post pehle se hai toh EDIT/UPDATE logic
      const file = data.image[0]
        ? await service.uploadFile(data.image[0])
        : null; // returns unique file id

      if (file) {
        await service.deleteFile(post.featuredImage);
      }
      const dbPost = await service.updatePost(post.$id, {
        // slug
        ...data,
        featuredImage: file ? file.$id : post.featuredImage,
      });
      if (dbPost) {
        navigate(`/post/${dbPost.$id}`);
      }
      //NEW POST LOGIC
    } else {
      // post = false => new post
      const file = await service.uploadFile(data.image[0]);
      if (file) {
        const fileId = file.$id;
        data.featuredImage = fileId;
        const dbPost = await service.createPost({
          ...data,
          userId: userData.$id,
        });
        if (dbPost) {
          navigate(`/post/${dbPost.$id}`);
        }
      }
    }
  };

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string")
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z0-9\s]+/g, "-") // Letters, numbers aur spaces ke alawa sab hatao
        .replace(/\s/g, "-"); // Saare spaces ko dash (-) me badlo
  }, []);

  //"Jaise hi user Title box mein kuch bhi type karega, yeh function use peeche se dhyan se sunega (watch karega), use slug mein badlega, aur automatically bina page refresh kiye use Slug wale box mein bhar dega."
  React.useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title, { shouldValidate: true }));
      }
    });
    //Cleanup Function
    return () => {
      subscription.unsubscribe(); //Iska kaam hai us watcher ko band karna.Yeh line memory leak se bachati hai.
    };
  }, [watch, slugTransform, setValue]);

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="grid grid-cols-1 lg:grid-cols-3 gap-6"
    >
      <div className="lg:col-span-2">
        <Input
          label="Title :"
          placeholder="Title"
          className="mb-4"
          {...register("title", { required: true })}
        />
        <Input
          label="Slug :"
          placeholder="Slug"
          className="mb-4"
          {...register("slug", { required: true })}
          onInput={(e) => {
            setValue("slug", slugTransform(e.currentTarget.value), {
              shouldValidate: true,
            });
          }}
        />
        <RTE
          label="Content :"
          name="content"
          control={control}
          defaultValue={getValues("content")}
        />
      </div>
      <div className="lg:col-span-1">
        <Input
          label="Featured Image :"
          type="file"
          className="mb-4"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />
        {post && (
          <div className="w-full mb-4 rounded-lg overflow-hidden border border-white/20">
            <img
              src={service.getFileView(post.featuredImage)}
              alt={post.title}
              className="w-full h-40 object-cover"
            />
          </div>
        )}
        <Select
          options={["active", "inactive"]}
          label="Status"
          className="mb-4"
          {...register("status", { required: true })}
        />
        <Button
          type="submit"
          bgColor={
            post
              ? "bg-green-500/30 dark:bg-green-500/20 hover:bg-green-500/50 dark:hover:bg-green-500/40 border-green-500/30"
              : undefined
          }
          textColor={post ? "text-green-400" : undefined}
          className="w-full"
        >
          {post ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  );
}

export default PostForm;
