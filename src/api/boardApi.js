/* 게시글 등록 API */
export async function createBoard(data) {

  const formData = new FormData();

  formData.append("title", data.title.trim());
  formData.append("author", data.author.trim());
  formData.append("content", data.content.trim());

  data.files.forEach(function (file) {
    formData.append("files", file);
  });

  const response = await fetch("/api/posts", {
    method: "POST",
    body: formData
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message);
  }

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
  const formData = new FormData();

  formData.append("title", data.title.trim());
  formData.append("author", data.author.trim());
  formData.append("content", data.content.trim());

  /* 기존 첨부파일 목록 */
  formData.append("existingFiles", JSON.stringify(data.existingFiles));

  /* 새 첨부파일 */
  data.newFiles.forEach(function (file) {
    formData.append("files", file);
  });

  const response = await fetch(`/api/posts/${id}`, {
    method: "PUT",
    body: formData
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message);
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