const copyButton = document.querySelector('.contact__copy');
const address = document.querySelector('.contact__address');

// async は、中で await を使うための目印
copyButton.addEventListener('click', async () => {

    // try { } catch { } は「まず try の中を試して、失敗したら catch の中を実行」
    try {
        // --- コピーする ---
        // address.textContent … アドレスの要素の中の文字を取り出す
        // .trim()             … 文字の前後の余計な空白や改行を消す
        // writeText(...)      … 渡された文字をクリップボードにコピーする
        // await               … コピーが終わるまで待ってから次へ進む
        await navigator.clipboard.writeText(address.textContent.trim());

        // --- ボタンの文字を変える ---
        copyButton.textContent = 'コピーしました';

        // --- 2秒後に元の文字に戻す ---
        setTimeout(() => {
            copyButton.textContent = 'アドレスをコピー';
        }, 2000);

    } catch (e) {

        // --- 失敗したとき ---
        // コピーが許可されていない環境などで、ここに来る
        // コンソール(F12)にエラーを表示して、プログラム全体が止まらないようにする
        console.error('コピーに失敗しました', e);
    }
});

