/* 게시글 등록 API */
export async function createBoard(data) {

  const response = await fetch("/api/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: data.title.trim(),
      author: data.author.trim(),
      content: data.content.trim()
    })
  })

  const result = await response.json();

  if (!response.ok) {

    throw new Error(result.message);

  };

  return result;

}

/* 게시글 목록 조회 API */
export async function getBoards(sort, keyword) {

  const params = new URLSearchParams({
    sort: sort,
    keyword: keyword
  });

  const response = await fetch(`/api/posts?${params}`, {
    method: "GET"
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message);
  }

  return result;

}

/* 게시글 상세 조회 API */
export async function getBoard(id) {

  const response = await fetch(`/api/posts/${id}`, {
    method: "GET"
  })

  const result = await response.json();

  if (!response.ok) {

    throw new Error(result.message);

  };

  return result;

}

/* 게시글 수정 API */
export async function updateBoard(id, data) {

  const response = await fetch(`/api/posts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: data.title.trim(),
      author: data.author.trim(),
      content: data.content.trim()
    })
  });

  const result = await response.json();

  if (!response.ok) {

    throw new Error("게시글 수정 실패");

  }

  return result;

}

/* 게시글 삭제 API */
export async function deleteBoard(id) {

  const response = await fetch(`/api/posts/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("게시글 삭제 실패");
  }

  return response.json();

}