Set sh = CreateObject("WScript.Shell")
appDir = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName)
indexPath = appDir & "\index.html"
edge1 = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
edge2 = "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
If CreateObject("Scripting.FileSystemObject").FileExists(edge1) Then
  sh.Run """" & edge1 & """ --app=""file:///" & Replace(indexPath, "\", "/") & """ --user-data-dir=""%TEMP%\patel-tools-edge-profile""", 1, False
ElseIf CreateObject("Scripting.FileSystemObject").FileExists(edge2) Then
  sh.Run """" & edge2 & """ --app=""file:///" & Replace(indexPath, "\", "/") & """ --user-data-dir=""%TEMP%\patel-tools-edge-profile""", 1, False
Else
  sh.Run """" & indexPath & """", 1, False
End If
