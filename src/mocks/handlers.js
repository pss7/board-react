
import { http, HttpResponse } from "msw";

const posts = [];

export const handlers = [

  /* 게시글 등록 API */
  http.post("/api/posts", async function ({ request }) {

    const formData = await request.formData();

    const title = formData.get("title");
    const content = formData.get("content");
    const author = formData.get("author");

    const files = formData.getAll("files");

    if (!title || !content || !author) {
      return HttpResponse.json(
        {
          message: "게시글 등록에 실패했습니다."
        },
        {
          status: 400
        }
      );
    }

    const post = {
      id: posts.length + 1,
      title: title,
      content: content,
      author: author,
      files: files.map(function (file) {
        return {
          name: file.name,
          size: file.size,
          type: file.type
        };
      }),
      createdAt: new Date().toISOString()
    };

    posts.push(post);

    return HttpResponse.json(
      {
        message: "게시글이 등록되었습니다.",
        post: post
      },
      {
        status: 201
      }
    );

  }),

  /* 게시글 목록 조회 API */
  http.get("/api/posts", function ({ request }) {

    const url = new URL(request.url);
    const sort = url.searchParams.get("sort");
    const keyword = url.searchParams.get("keyword");

    console.log("정렬 기준:", sort);
    console.log("검색어:", keyword);

    let sortedPosts = [...posts];

    /* 게시글 검색 */
    if (keyword) {
      sortedPosts = sortedPosts.filter(function (data) {
        return data.title.includes(keyword);
      });
    }

    /* 최신순 정렬 */
    if (sort === "latest") {
      sortedPosts.sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
    }

    /* 오래된 순 정렬 */
    if (sort === "oldest") {
      sortedPosts.sort(function (a, b) {
        return new Date(a.createdAt) - new Date(b.createdAt);
      });
    }

    console.log("검색 및 정렬 결과:", sortedPosts);

    return HttpResponse.json(
      {
        message: "게시글 목록 조회 완료",
        posts: sortedPosts
      },
      {
        status: 200
      }
    );

  }),

  /* 게시글 상세 조회 API */
  http.get("/api/posts/:id", function ({ params }) {

    const post = posts.find(function (data) {
      return data.id === Number(params.id);
    });

    /* 게시글 조회 실패 */
    if (!post) {
      return HttpResponse.json(
        {
          message: "게시글을 찾을 수 없습니다."
        },
        {
          status: 404
        }
      );
    }

    /* 게시글 조회 성공 */
    return HttpResponse.json(
      {
        message: "게시글 상세 조회 완료",
        post: post
      },
      {
        status: 200
      }
    );

  }),

  /* 게시글 수정 API */
  http.put("/api/posts/:id", async function ({ request, params }) {
    const formData = await request.formData();

    const title = formData.get("title");
    const author = formData.get("author");
    const content = formData.get("content");

    const existingFiles = JSON.parse(
      formData.get("existingFiles") || "[]"
    );

    const newFiles = formData.getAll("files");

    const post = posts.find(function (data) {
      return data.id === Number(params.id);
    });

    if (!post) {
      return HttpResponse.json(
        { message: "게시글을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    if (!title || !author || !content) {
      return HttpResponse.json(
        { message: "게시글 수정에 실패했습니다." },
        { status: 400 }
      );
    }

    post.title = title;
    post.author = author;
    post.content = content;

    post.files = [
      ...existingFiles,
      ...newFiles.map(function (file) {
        return {
          name: file.name,
          size: file.size,
          type: file.type
        };
      })
    ];

    return HttpResponse.json(
      {
        message: "게시글이 수정되었습니다.",
        post: post
      },
      { status: 200 }
    );
  }),

  /* 게시글 삭제 API */
  http.delete("/api/posts/:id", function ({ params }) {

    const index = posts.findIndex(function (data) {
      return data.id === Number(params.id);
    });

    /* 게시글 삭제 실패 */
    if (index === -1) {
      return HttpResponse.json(
        {
          message: "게시글을 찾을 수 없습니다."
        },
        {
          status: 404
        }
      );
    }

    /* 게시글 삭제 */
    posts.splice(index, 1);

    /* 삭제 성공 응답 */
    return HttpResponse.json(
      {
        message: "게시글이 삭제되었습니다."
      },
      {
        status: 200
      }
    );

  }),

];
