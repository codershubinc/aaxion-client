"use client";

import { useAuth } from "@/hooks/useAuth";
import { useFiles } from "@/hooks/useFiles";
import { FileExplorer } from "@/components/FileExplorer";
import { AuthScreen } from "@/components/AuthScreen";

export default function ExplorerClientPage() {
  const auth = useAuth();
  const files = useFiles(auth.apiUrl, auth.token);

  if (!auth.token) {
    return (
      <AuthScreen
        apiUrl={auth.apiUrl}
        authLoading={auth.authLoading}
        authError={auth.authError}
        onLogin={auth.handleLogin}
      />
    );
  }

  return (
    <FileExplorer
      apiUrl={auth.apiUrl}
      token={auth.token}
      currentDir={files.currentDir}
      files={files.files}
      filesLoading={files.filesLoading}
      filesError={files.filesError}
      searchQuery={files.searchQuery}
      setSearchQuery={files.setSearchQuery}
      showCreateFolderModal={files.showCreateFolderModal}
      setShowCreateFolderModal={files.setShowCreateFolderModal}
      previewImage={files.previewImage}
      setPreviewImage={files.setPreviewImage}
      fetchDirectory={files.fetchDirectory}
      handleCreateDirectory={files.handleCreateDirectory}
      formatBytes={files.formatBytes}
      isImageFile={files.isImageFile}
      isVideoFile={files.isVideoFile}
    />
  );
}
