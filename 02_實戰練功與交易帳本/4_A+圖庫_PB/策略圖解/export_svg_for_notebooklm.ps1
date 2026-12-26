<#
.SYNOPSIS
    批次匯出 Trading Vault 策略圖解 (.svg) 為 NotebookLM 可讀來源（純文字 .txt / 摘要 .md / 可選 .png）
.DESCRIPTION
    不修改原本 4_A+圖庫_PB\策略圖解 目錄，另建獨立匯出資料夾，避免外掛覆蓋與 MIME 誤判。
#>
param(
    [string]$VaultRoot = "C:\Trading Vault",
    [string]$SourceRel = "02_實戰練功與交易帳本\4_A+圖庫_PB\策略圖解",
    [string]$OutRootRel = "02_實戰練功與交易帳本\4_A+圖庫_PB\策略圖解-notebooklm-export",
    [switch]$ExportPng
)

$ErrorActionPreference = "Stop"

$srcDir = Join-Path $VaultRoot $SourceRel
$outDir = Join-Path $VaultRoot $OutRootRel
$txtDir = Join-Path $outDir "txt"
$mdDir  = Join-Path $outDir "md"
$pngDir = Join-Path $outDir "png"

if (-not (Test-Path $srcDir)) {
    throw "找不到來源資料夾: $srcDir"
}

New-Item -ItemType Directory -Force -Path $txtDir, $mdDir | Out-Null
if ($ExportPng) {
    New-Item -ItemType Directory -Force -Path $pngDir | Out-Null
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$svgFiles = Get-ChildItem -Path $srcDir -Filter "*.svg" | Sort-Object Name

$inkscape = Get-Command inkscape -ErrorAction SilentlyContinue
$indexLines = [System.Collections.Generic.List[string]]::new()
$indexLines.Add("# 策略圖解 NotebookLM 匯出索引")
$indexLines.Add("")
$indexLines.Add("- 來源目錄：``$srcDir``")
$indexLines.Add("- 匯出時間：$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')")
$indexLines.Add("- 檔案總數：$($svgFiles.Count)")
$indexLines.Add("")
$indexLines.Add("| 檔名 | 純文字 .txt | 摘要 .md | PNG 狀態 |")
$indexLines.Add("| :--- | :---: | :---: | :--- |")

foreach ($file in $svgFiles) {
    $base = $file.BaseName
    $xmlText = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)

    # 1. 輸出真 UTF-8 無 BOM 純文字 .txt（供需要完整 XML 的情境）
    $txtPath = Join-Path $txtDir ($base + ".txt")
    [System.IO.File]::WriteAllText($txtPath, $xmlText, $utf8NoBom)

    # 2. 抽取 <text> / <tspan> 成為精簡 .md 來源（較不易被 NotebookLM 拒收且省 Token）
    $texts = [System.Collections.Generic.List[string]]::new()
    try {
        [xml]$xmlDoc = $xmlText
        $nsmgr = New-Object System.Xml.XmlNamespaceManager($xmlDoc.NameTable)
        $nsmgr.AddNamespace("svg", "http://www.w3.org/2000/svg")
        $nodes = $xmlDoc.SelectNodes("//*[local-name()='text' or local-name()='tspan']", $nsmgr)
        foreach ($n in $nodes) {
            $t = ($n.InnerText -replace '\s+', ' ').Trim()
            if (-not [string]::IsNullOrWhiteSpace($t)) {
                $texts.Add($t)
            }
        }
    } catch {
        $texts.Add("(XML 解析略過，請參考對應 txt 檔)")
    }

    $uniqueTexts = $texts | Select-Object -Unique
    $mdBuilder = New-Object System.Text.StringBuilder
    [void]$mdBuilder.AppendLine("---")
    [void]$mdBuilder.AppendLine("title: $base")
    [void]$mdBuilder.AppendLine("source_svg: $($file.Name)")
    [void]$mdBuilder.AppendLine("exported_at: $(Get-Date -Format 'yyyy-MM-ddTHH:mm:ss')")
    [void]$mdBuilder.AppendLine("---")
    [void]$mdBuilder.AppendLine("# $base")
    [void]$mdBuilder.AppendLine("")
    [void]$mdBuilder.AppendLine("## 圖面文字與標籤抽取")
    foreach ($line in $uniqueTexts) {
        [void]$mdBuilder.AppendLine("- $line")
    }

    $mdPath = Join-Path $mdDir ($base + ".md")
    [System.IO.File]::WriteAllText($mdPath, $mdBuilder.ToString(), $utf8NoBom)

    # 3. 可選：使用 Inkscape 轉出 PNG
    $pngStatus = "略過"
    if ($ExportPng) {
        if ($inkscape) {
            $pngPath = Join-Path $pngDir ($base + ".png")
            & $inkscape.Source $file.FullName --export-type=png --export-filename=$pngPath --export-width=1200 | Out-Null
            $pngStatus = "✅ 已轉出"
        } else {
            $pngStatus = "⚠️ 未安裝 inkscape"
        }
    }

    $indexLines.Add("| $($file.Name) | ✅ | ✅ | $pngStatus |")
}

$indexPath = Join-Path $outDir "00_匯出索引.md"
[System.IO.File]::WriteAllLines($indexPath, $indexLines, $utf8NoBom)

Write-Host "完成！共處理 $($svgFiles.Count) 個 SVG 檔案，輸出於: $outDir"
