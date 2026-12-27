import json,sys,re,importlib
sys.path.insert(0,"tools"); sys.path.insert(0,"work")
import lessonkit as K
LANGS=[("cpp","C++"),("csharp","C#"),("python","Python"),("javascript","JavaScript"),("java","Java"),("php","PHP"),("html","HTML"),("css","CSS")]
PRINT={"python":"print()","javascript":"console.log()","php":"echo","cpp":"std::cout / cout","java":"System.out.println()","csharp":"Console.WriteLine()"}
def wrap(lang,body):
    if lang=="cpp": return "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n"+"".join("    "+l+"\n" for l in body)+"    return 0;\n}"
    if lang=="java": return "public class Main {\n    public static void main(String[] args) {\n"+"".join("        "+l+"\n" for l in body)+"    }\n}"
    if lang=="csharp": return "using System;\n\nclass Program {\n    static void Main() {\n"+"".join("        "+l+"\n" for l in body)+"    }\n}"
    if lang=="php": return "<?php\n"+"\n".join(body)
    return "\n".join(body)
def say(lang,t,nl=True):
    q='"'+t+'"'
    return {"python":f"print({q})","javascript":f"console.log({q});","php":f'echo "{t}\\n";',"cpp":f"cout << {q} << endl;","java":f"System.out.println({q});","csharp":f"Console.WriteLine({q});"}[lang]
def callpat(lang,t):
    t=re.escape(t)
    return {"python":r'print\s*\(\s*["\']'+t,"javascript":r'console\.log\s*\(\s*["\']'+t,"php":r'echo\s+["\']'+t,"cpp":r'cout\s*<<\s*"'+t,"java":r'System\.out\.println\s*\(\s*"'+t,"csharp":r'Console\.WriteLine\s*\(\s*"'+t}[lang]
def gen(lang):
    pr=PRINT[lang]
    cm={"python":"#"}.get(lang,"//")
    L=[]
    L.append(("Ekrana yazdırma",f"Program yazdığımız ilk iş ekrana bir şey yazdırmaktır. {lang.upper() if lang!='csharp' else 'C#'} dilinde bunu {pr} ile yaparız. Yazdırmak istediğin metni tırnak içine al.",
      "Ekrana yazdırma komutunu kullan ve metni tırnak içine yaz: Merhaba Syntaxa!",
      wrap(lang,[say(lang,"Merhaba Syntaxa!")]),"Merhaba Syntaxa!",[callpat(lang,"Merhaba Syntaxa!")]))
    L.append(("İki satır yazdırma","Her yazdırma komutu çıktıyı kendi satırına koyar. Birden fazla satır yazdırmak için komutu alt alta tekrar yazarsın; program satırları yukarıdan aşağıya sırayla çalıştırır.",
      "Komutu iki kez yaz: önce Merhaba!, sonra Kod yazmaya başlıyoruz.",
      wrap(lang,[say(lang,"Merhaba!"),say(lang,"Kod yazmaya başlıyoruz.")]),"Merhaba!\nKod yazmaya başlıyoruz.",[callpat(lang,"Merhaba!"),callpat(lang,"Kod yazmaya başlıyoruz.")]))
    v3={"python":['isim = "Ada"','print("Merhaba, " + isim + "!")'],"javascript":['const isim = "Ada";','console.log("Merhaba, " + isim + "!");'],"php":['$isim = "Ada";','echo "Merhaba, " . $isim . "!\\n";'],
        "cpp":['string isim = "Ada";','cout << "Merhaba, " << isim << "!" << endl;'],"java":['String isim = "Ada";','System.out.println("Merhaba, " + isim + "!");'],"csharp":['string isim = "Ada";','Console.WriteLine("Merhaba, " + isim + "!");']}[lang]
    code3=wrap(lang,v3)
    if lang=="cpp": code3=code3.replace("using namespace std;","#include <string>\nusing namespace std;") if False else code3
    L.append(("Değişken kullanma","Değişken, bir değeri saklayan ve ona isim veren kutudur. Önce değişkene bir metin ata, sonra yazdırırken onu kullan. Metinleri + işaretiyle birleştirebilirsin." if lang!="php" else "Değişken, bir değeri saklayan ve ona isim veren kutudur. PHP'de değişken adları $ ile başlar. Metinleri nokta (.) ile birleştirirsin.",
      "isim adlı bir değişkene Ada değerini ver, sonra Merhaba, isim! yazdır.",code3,"Merhaba, Ada!",[r'["\']Ada["\']',callpat(lang,"Merhaba, ")]))
    v4={"python":["a = 7","b = 5",'print(a, "+", b, "=", a + b)'],"javascript":["const a = 7;","const b = 5;",'console.log(a + " + " + b + " = " + (a + b));'],"php":["$a = 7;","$b = 5;",'echo "$a + $b = " . ($a + $b) . "\\n";'],
        "cpp":["int a = 7;","int b = 5;",'cout << a << " + " << b << " = " << a + b << endl;'],"java":["int a = 7;","int b = 5;",'System.out.println(a + " + " + b + " = " + (a + b));'],"csharp":["int a = 7;","int b = 5;",'Console.WriteLine(a + " + " + b + " = " + (a + b));']}[lang]
    L.append(("Sayıları toplama","Sayılar tırnaksız yazılır ve işlem yapılabilir. Toplama için + işareti kullanılır. İki sayıyı iki değişkende sakla, sonuçlarını toplayıp ekrana yazdır.",
      "a değişkenine 7, b değişkenine 5 ver ve toplamlarını 7 + 5 = 12 biçiminde yazdır.",wrap(lang,v4),"7 + 5 = 12",[r'\b7\b',r'\b5\b',r'\+']))
    c5=[f"{cm} Bu satır çalışmaz",say(lang,"Yorumlar çalışmaz.")]
    L.append(("Yorum satırı","Yorum, kodu açıklamak için yazılan ve program tarafından yok sayılan satırdır. "+("Python'da yorum # ile başlar." if lang=="python" else "Bu dilde tek satırlık yorum // ile başlar.")+" Yorum yazdığın satır çıktıyı etkilemez.",
      "Bir yorum satırı yaz, altına Yorumlar çalışmaz. mesajını yazdıran komutu ekle.",wrap(lang,c5),"Yorumlar çalışmaz.",[(r"#" if lang=="python" else r"//"),callpat(lang,"Yorumlar çalışmaz.")]))
    return L
out=[]; errs=[]
import tempfile
base=tempfile.mkdtemp()
for code,name in LANGS:
    items=[]
    if code in ("html","css"):
        mod=importlib.import_module("html_u1_5" if code=="html" else "css_p1")
        for t in mod.L[:5]: items.append(t)
    else:
        items=gen(code)
    ls=[]
    for i,(t,th,h,c,e,p) in enumerate(items):
        for pat in p:
            if not re.search(pat,c,re.S|re.M): errs.append(f"{code}-{i+1}: kalıp uymuyor {pat}")
        if code in ("python","javascript","php","cpp","java"):
            r=K.execute(code,c,base)
            ok,o=r
            if not ok or K.normalize_output(o)!=K.normalize_output(e): errs.append(f"{code}-{i+1}: çıktı {o!r} != {e!r}")
        ls.append({"id":f"{code}-{i+1:03d}","title":t,"theory":th,"hint":h,"codeSnippet":c,"expectedOutput":e,"solutionPatterns":p})
    out.append({"code":code,"name":name,"lessons":ls})
print("HATALAR:",errs or "yok")
open("web/lessons.js","w",encoding="utf-8").write("window.SYNTAXA_COURSES = "+json.dumps(out,ensure_ascii=False,indent=1)+";\n")
