import zipfile
import xml.etree.ElementTree as ET

def get_docx_text(path):
    """
    Take the path of a docx file as argument, return the text in unicode.
    """
    document = zipfile.ZipFile(path)
    xml_content = document.read('word/document.xml')
    document.close()
    tree = ET.fromstring(xml_content)

    ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
    text = ""
    for paragraph in tree.findall('.//w:p', ns):
        for node in paragraph.findall('.//w:t', ns):
            if node.text:
                text += node.text
        text += "\n"
    return text

if __name__ == "__main__":
    import sys
    try:
        print(get_docx_text(sys.argv[1]))
    except Exception as e:
        print(f"Error: {e}")
